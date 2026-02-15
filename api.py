import os
from openai import OpenAI

client = OpenAI(
    base_url="https://router.huggingface.co/v1",
    api_key=os.getenv("HF_TOKEN")
)

response = client.responses.create(
    # Use a supported model like one shown in docs
    model="openai/gpt-oss-120b:groq",  
    instructions="You are a helpful financial assistant.",
    input="Explain how someone earning $4000 a month can save and invest."
)

print(response.output_text)
