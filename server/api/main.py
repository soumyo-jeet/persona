from flask import Flask, request, jsonify
import joblib
import os
import pandas as pd
import numpy as np
from flask_cors import CORS
import shap
import google.generativeai as genai
import re


app = Flask(__name__)
api_key = os.environ.get("GEMINI_API_KEY")
if not api_key:
    raise RuntimeError("GEMINI_API_KEY environment variable must be set")
genai.configure(api_key=api_key)
CORS(app, resources={r"/*": {"origins": ["http://localhost:3000", "https://persona-amber-two.vercel.app"]}}) 

clf = joblib.load('./model/clf_model.joblib')
X_train = pd.read_csv('./model/train_data.csv')


# shap model building
explainer = shap.Explainer(clf, X_train)


def generate_content (data):
    op = data['overall_persona']
    ca = data['complete_anal']

    prompt = f'''
        Depending on user's physical attributes and behaviour they predicted there personality. Here is the result :
        
        Overall Personality: {op}
        Complete Analysis: {ca}

        In the complete analysis, for all personalities it is described that by which feature it is more positively (max_pos attribute) and negetively afftected (max_neg attribute).

        Keeping in mind his / her overall personality prediction generate a personality report including his / her weakness and strength. 
        *In the report also include must for which reasons him / her personality is more near to {op} not to others.*

        

        ***Response Instructions***
        1. Keep in mind, it's a fun platform your all response should be funny, consise and filled with relevant emojies.
        2. Don't make lengthy responses (max 3 lines).
        3. Give simple code, no markdown / json / key-value pairs should be there.
        4. Please avoid using '*' s / any other operators in text!


        ***Example:*** 
        Your personality? Confident! 😎 Your directness is your superpower, giving you that 'boss' energy.
        The analysis cheekily suggests being female might challenge your shine (psst, we know that's totally wrong! 😉).    
        But your no-nonsense style means you're confident, not rude (you're too empathetic! 🥰), nor shy (you're too assertive! 🚀).

    '''

    model = genai.GenerativeModel("models/gemini-2.5-flash")
    response = model.generate_content(prompt)

    print(response.text)

    exp = r'\*'
    content = re.sub(exp, ' ', response.text)
    return content





def modify_data (test_df, cols):
    # add missing columns (fill with 0)
    for col in cols:
        if col not in test_df.columns:
            test_df[col] = 0

    # ensure same column order as training
    test_df = test_df[cols]

    return test_df

def decode_persona (encoded_persona):
    if encoded_persona == 0:
        return 'Confident'
    elif encoded_persona == 1:
        return 'Rude'
    elif encoded_persona == 2:
        return 'Friendly'
    elif encoded_persona== 3:
        return 'Polite'
    elif encoded_persona == 4:
        return 'Shy'



@app.route('/predict_pesona', methods=['POST'])
def predict_data():
    # data fetching
    data = request.get_json()

    # data preprocessing
    data_df = pd.DataFrame([data])

    data_df_dummied = pd.get_dummies(data_df, dtype=int)
    
    data_final = modify_data(data_df_dummied, X_train.columns)

    shap_values = explainer(data_final)

    print(shap_values)

    # shap analysis
    features = X_train.columns.to_list()
    predicted_persona = clf.predict(data_final)
    print(predicted_persona)

    # each row -> feature contributions to each class (ith row ith class)
    shap_values_ = shap_values.values.T


    persona_shaps = []

    for i in range (5):
        persona = decode_persona(i)
        if shap_values_[i].min() < 0:
            max_neg = features[shap_values_[i].argmax()]
            max_neg_fet = {
                'feature': max_neg,
                'value': int(data_final.loc[0, max_neg])  # extract scalar
            }

        else:
            max_neg= 'Nothing'
            max_neg_fet = max_neg

        max_pos = features[shap_values_[i].argmax()]

        

        persona_shaps.append({
            'persona': persona,
            'max_pos': {
                'feature': max_pos,
                'value': int(data_final.loc[0, max_pos])  # extract scalar
            },
            'max_neg': max_neg_fet
        })


    content_data = {
        "overall_persona": decode_persona(int(predicted_persona[0])), 
        "complete_anal": persona_shaps
    }
    content = generate_content(content_data)

    return jsonify({"overall_persona": decode_persona(int(predicted_persona[0])), "content": content})

if __name__ == '__main__':
    app.run(debug=True)