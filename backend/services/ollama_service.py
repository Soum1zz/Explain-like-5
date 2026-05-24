import requests
def simplify_text(text):
    

    prompt = f"""
    Explain this to me like I am 5 years old without any honorifics towards me and keep it short:
    {text}
    """
    
    response = requests.post(
        "http://localhost:11434/api/generate",
        json={
            "model": "phi3",
            "prompt": prompt,
            "stream": False
        }
    )
    print(response.status_code)
    print(response.text)

    data = response.json()

    return data["response"]