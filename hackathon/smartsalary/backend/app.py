import os
import json
import requests
from flask import Flask, request, jsonify
from flask_cors import CORS
from dotenv import load_dotenv
import traceback

load_dotenv()

app = Flask(__name__)
CORS(app, origins=["http://localhost:3000", "http://127.0.0.1:3000"])

# Hugging Face API configuration
HF_TOKEN = os.getenv("HF_TOKEN")
HF_API_URL = "https://api-inference.huggingface.co/models/mistralai/Mistral-7B-Instruct-v0.3"

if not HF_TOKEN:
    print("⚠️ WARNING: HF_TOKEN not found in environment variables!")
    print("Please add your Hugging Face token to the .env file")

headers = {
    "Authorization": f"Bearer {HF_TOKEN}",
    "Content-Type": "application/json"
}

# City cost of living database (simplified)
CITY_COST_DATA = {
    "new york": {
        "country": "USA",
        "rent_1br": 3500,
        "rent_shared": 1800,
        "utilities": 150,
        "groceries": 500,
        "transport": 130,
        "dining": 700,
        "overall_index": 100
    },
    "san francisco": {
        "country": "USA",
        "rent_1br": 3200,
        "rent_shared": 1600,
        "utilities": 140,
        "groceries": 480,
        "transport": 120,
        "dining": 650,
        "overall_index": 95
    },
    "los angeles": {
        "country": "USA",
        "rent_1br": 2500,
        "rent_shared": 1300,
        "utilities": 130,
        "groceries": 450,
        "transport": 110,
        "dining": 600,
        "overall_index": 80
    },
    "chicago": {
        "country": "USA",
        "rent_1br": 2000,
        "rent_shared": 1000,
        "utilities": 120,
        "groceries": 400,
        "transport": 100,
        "dining": 500,
        "overall_index": 65
    },
    "miami": {
        "country": "USA",
        "rent_1br": 2200,
        "rent_shared": 1100,
        "utilities": 140,
        "groceries": 450,
        "transport": 110,
        "dining": 550,
        "overall_index": 70
    },
    "seattle": {
        "country": "USA",
        "rent_1br": 2300,
        "rent_shared": 1200,
        "utilities": 130,
        "groceries": 450,
        "transport": 115,
        "dining": 580,
        "overall_index": 75
    },
    "boston": {
        "country": "USA",
        "rent_1br": 2400,
        "rent_shared": 1250,
        "utilities": 140,
        "groceries": 470,
        "transport": 110,
        "dining": 600,
        "overall_index": 78
    },
    "austin": {
        "country": "USA",
        "rent_1br": 1700,
        "rent_shared": 900,
        "utilities": 120,
        "groceries": 380,
        "transport": 95,
        "dining": 450,
        "overall_index": 55
    },
    "denver": {
        "country": "USA",
        "rent_1br": 1800,
        "rent_shared": 950,
        "utilities": 115,
        "groceries": 400,
        "transport": 100,
        "dining": 480,
        "overall_index": 58
    },
    "london": {
        "country": "UK",
        "rent_1br": 2800,
        "rent_shared": 1400,
        "utilities": 200,
        "groceries": 450,
        "transport": 180,
        "dining": 650,
        "overall_index": 85
    },
    "manchester": {
        "country": "UK",
        "rent_1br": 1500,
        "rent_shared": 800,
        "utilities": 160,
        "groceries": 350,
        "transport": 120,
        "dining": 450,
        "overall_index": 50
    },
    "toronto": {
        "country": "Canada",
        "rent_1br": 2000,
        "rent_shared": 1100,
        "utilities": 150,
        "groceries": 400,
        "transport": 120,
        "dining": 550,
        "overall_index": 65
    },
    "vancouver": {
        "country": "Canada",
        "rent_1br": 2300,
        "rent_shared": 1300,
        "utilities": 140,
        "groceries": 450,
        "transport": 115,
        "dining": 600,
        "overall_index": 75
    },
    "sydney": {
        "country": "Australia",
        "rent_1br": 2500,
        "rent_shared": 1300,
        "utilities": 180,
        "groceries": 500,
        "transport": 150,
        "dining": 650,
        "overall_index": 80
    },
    "melbourne": {
        "country": "Australia",
        "rent_1br": 2000,
        "rent_shared": 1100,
        "utilities": 160,
        "groceries": 450,
        "transport": 140,
        "dining": 550,
        "overall_index": 70
    },
    "singapore": {
        "country": "Singapore",
        "rent_1br": 3000,
        "rent_shared": 1500,
        "utilities": 150,
        "groceries": 500,
        "transport": 120,
        "dining": 600,
        "overall_index": 90
    },
    "tokyo": {
        "country": "Japan",
        "rent_1br": 2000,
        "rent_shared": 1000,
        "utilities": 180,
        "groceries": 500,
        "transport": 100,
        "dining": 550,
        "overall_index": 75
    },
    "berlin": {
        "country": "Germany",
        "rent_1br": 1500,
        "rent_shared": 800,
        "utilities": 200,
        "groceries": 400,
        "transport": 90,
        "dining": 450,
        "overall_index": 55
    },
    "paris": {
        "country": "France",
        "rent_1br": 1800,
        "rent_shared": 950,
        "utilities": 150,
        "groceries": 450,
        "transport": 80,
        "dining": 550,
        "overall_index": 70
    },
    "mumbai": {
        "country": "India",
        "rent_1br": 600,
        "rent_shared": 300,
        "utilities": 80,
        "groceries": 150,
        "transport": 50,
        "dining": 120,
        "overall_index": 25
    },
    "delhi": {
        "country": "India",
        "rent_1br": 500,
        "rent_shared": 250,
        "utilities": 70,
        "groceries": 140,
        "transport": 45,
        "dining": 100,
        "overall_index": 22
    },
    "bangalore": {
        "country": "India",
        "rent_1br": 550,
        "rent_shared": 280,
        "utilities": 75,
        "groceries": 145,
        "transport": 48,
        "dining": 110,
        "overall_index": 24
    },
    "default": {
        "country": "Other",
        "rent_1br": 1500,
        "rent_shared": 800,
        "utilities": 150,
        "groceries": 400,
        "transport": 100,
        "dining": 400,
        "overall_index": 50
    }
}

def get_city_data(city_name):
    """Get cost of living data for a city"""
    if not city_name:
        return None
    
    city_key = city_name.lower().strip()
    return CITY_COST_DATA.get(city_key, CITY_COST_DATA.get("default"))

@app.route('/api/cities', methods=['GET'])
def get_cities():
    """Get list of available cities"""
    cities = list(CITY_COST_DATA.keys())
    cities.remove('default')
    return jsonify({
        "success": True,
        "cities": sorted(cities)
    })

def query_huggingface(prompt):
    """Send query to Hugging Face API"""
    payload = {
        "inputs": prompt,
        "parameters": {
            "max_new_tokens": 2000,
            "temperature": 0.7,
            "top_p": 0.95,
            "do_sample": True
        }
    }
    
    try:
        response = requests.post(HF_API_URL, headers=headers, json=payload, timeout=30)
        response.raise_for_status()
        return response.json()
    except requests.exceptions.Timeout:
        print("⏰ Hugging Face API timeout")
        return None
    except requests.exceptions.RequestException as e:
        print(f"❌ Hugging Face API error: {str(e)}")
        return None

@app.route('/api/financial-advice', methods=['POST'])
def get_financial_advice():
    """Generate personalized financial advice based on user profile"""
    try:
        data = request.json
        salary = data.get('salary')
        age = data.get('age', 25)
        goals = data.get('goals', 'save and invest')
        risk_tolerance = data.get('risk_tolerance', 'moderate')
        
        # NEW: Housing and location parameters
        housing_status = data.get('housing_status', 'rent')  # 'own', 'rent', 'living_with_family'
        city = data.get('city', '')
        shared_accommodation = data.get('shared_accommodation', False)  # True if sharing rent
        
        # Get city cost data
        city_data = get_city_data(city)
        
        # Validate inputs
        if not salary or salary <= 0:
            return jsonify({
                "success": False,
                "error": "Please enter a valid salary amount"
            }), 400
        
        print(f"💰 Generating advice for: ${salary}/month, {city}, Housing: {housing_status}")
        
        # Construct detailed prompt for the AI
        prompt = construct_ai_prompt(salary, age, goals, risk_tolerance, housing_status, city, shared_accommodation, city_data)
        
        # Try to get response from Hugging Face
        hf_response = query_huggingface(prompt)
        advice_text = None
        
        if hf_response and isinstance(hf_response, list) and len(hf_response) > 0:
            if "generated_text" in hf_response[0]:
                advice_text = hf_response[0]["generated_text"]
            elif isinstance(hf_response[0], dict) and "generated_text" in hf_response[0]:
                advice_text = hf_response[0]["generated_text"]
        
        # If Hugging Face fails or returns empty, use fallback
        if not advice_text or len(advice_text) < 100:
            print("⚠️ Using fallback advice generator")
            advice_text = generate_fallback_advice(salary, age, risk_tolerance, goals, housing_status, city, shared_accommodation, city_data)
        
        # Calculate city-specific budget breakdown
        budget_breakdown = calculate_budget_breakdown(salary, housing_status, city_data, shared_accommodation)
        
        return jsonify({
            "success": True,
            "advice": advice_text,
            "budget_breakdown": budget_breakdown,
            "salary": salary,
            "risk_tolerance": risk_tolerance,
            "age": age,
            "goals": goals,
            "housing_status": housing_status,
            "city": city or "Not specified",
            "city_data": city_data,
            "source": "huggingface" if hf_response else "fallback"
        })
        
    except Exception as e:
        print(f"❌ Error generating advice: {str(e)}")
        traceback.print_exc()
        
        # Return fallback advice if API fails
        fallback_advice = generate_fallback_advice(
            data.get('salary', 4000),
            data.get('age', 25),
            data.get('risk_tolerance', 'moderate'),
            data.get('goals', 'save and invest'),
            data.get('housing_status', 'rent'),
            data.get('city', ''),
            data.get('shared_accommodation', False),
            get_city_data(data.get('city', ''))
        )
        
        budget_breakdown = calculate_budget_breakdown(
            data.get('salary', 4000),
            data.get('housing_status', 'rent'),
            get_city_data(data.get('city', '')),
            data.get('shared_accommodation', False)
        )
        
        return jsonify({
            "success": True,
            "advice": fallback_advice,
            "budget_breakdown": budget_breakdown,
            "warning": "Using fallback advice - AI service unavailable",
            "salary": data.get('salary'),
            "risk_tolerance": data.get('risk_tolerance'),
            "housing_status": data.get('housing_status'),
            "city": data.get('city', 'Not specified'),
            "source": "fallback"
        })

def construct_ai_prompt(salary, age, goals, risk_tolerance, housing_status, city, shared_accommodation, city_data):
    """Construct AI prompt with housing and location context"""
    
    housing_context = ""
    if housing_status == 'own':
        housing_context = "- I already own a house (no rent/mortgage payments)"
    elif housing_status == 'living_with_family':
        housing_context = "- I live with family (minimal or no rent)"
    else:  # rent
        if shared_accommodation:
            housing_context = f"- I rent a shared apartment in {city or 'my city'} (splitting costs)"
        else:
            housing_context = f"- I rent my own apartment in {city or 'my city'}"
    
    city_context = ""
    if city and city_data:
        city_context = f"""
CITY-SPECIFIC INFORMATION:
- City: {city.title()}, {city_data.get('country', '')}
- Cost of Living Index: {city_data.get('overall_index', 50)}/100
- Average Rent (1BR): ${city_data.get('rent_1br', 1500):,}/month
- Average Utilities: ${city_data.get('utilities', 150):,}/month
- Average Groceries: ${city_data.get('groceries', 400):,}/month
- Public Transport: ${city_data.get('transport', 100):,}/month
"""
    
    return f"""<s>[INST] <<SYS>>
You are a certified financial advisor with 20 years of experience. You specialize in helping young professionals manage their money based on their specific living situation and location. Always provide specific numbers, percentages, and actionable steps. Be encouraging but realistic. Use simple language.
<</SYS>>

Provide personalized financial advice for someone with this profile:

USER PROFILE:
- Monthly Income: ${salary}
- Age: {age}
- Risk Tolerance: {risk_tolerance}
- Goals: {goals}
- Housing Status: {housing_context}
{city_context}

Based on their housing status and city location, provide:

1. SMART SALARY BREAKDOWN - Show exact percentages and dollar amounts considering their housing situation:
   - If they own a house: More money available for investments and savings
   - If they rent: Include rent and utilities in essential expenses
   - If living with family: Opportunity to save more aggressively

2. CITY-SPECIFIC BUDGET - Calculate realistic expenses based on their city's cost of living

3. INVESTMENT RECOMMENDATIONS - Tailored to their available disposable income

4. HOUSING-OPTIMIZED GOALS:
   - If they own: Home equity optimization, renovation savings
   - If they rent: Future home buying plan
   - If with family: Independence timeline

5. LOCATION-SPECIFIC TIPS - Tax benefits, local investment options

Make it personal, include SPECIFIC NUMBERS in dollars. Use emojis. [/INST]</s>

[INST] Generate detailed financial advice for someone earning ${salary}/month who {housing_context.lower()} in {city or 'their city'}. [/INST]"""

def calculate_budget_breakdown(salary, housing_status, city_data, shared_accommodation):
    """Calculate city-specific budget breakdown"""
    salary_num = float(salary)
    
    # Base percentages
    if housing_status == 'own':
        housing_pct = 5  # Only maintenance, property tax
        savings_pct = 30
        investment_pct = 30
        expenses_pct = 30
        emergency_pct = 5
    elif housing_status == 'living_with_family':
        housing_pct = 5  # Minimal contribution
        savings_pct = 35
        investment_pct = 25
        expenses_pct = 30
        emergency_pct = 5
    else:  # rent
        if city_data:
            # Calculate realistic rent based on city data
            if shared_accommodation:
                estimated_rent = city_data.get('rent_shared', 800)
            else:
                estimated_rent = city_data.get('rent_1br', 1500)
            
            # Adjust rent to be percentage of salary but not exceed city average
            recommended_rent = min(estimated_rent, salary_num * 0.3)
            housing_pct = (recommended_rent / salary_num) * 100
        else:
            housing_pct = 25  # Default
        
        savings_pct = 20
        investment_pct = 15
        expenses_pct = 35
        emergency_pct = 5
    
    # Calculate dollar amounts
    housing_amount = int(salary_num * housing_pct / 100)
    savings_amount = int(salary_num * savings_pct / 100)
    investment_amount = int(salary_num * investment_pct / 100)
    expenses_amount = int(salary_num * expenses_pct / 100)
    emergency_amount = int(salary_num * emergency_pct / 100)
    
    # City-specific expense breakdown
    if city_data and housing_status == 'rent':
        groceries = city_data.get('groceries', 400)
        transport = city_data.get('transport', 100)
        utilities = city_data.get('utilities', 150)
        dining = city_data.get('dining', 400)
    else:
        groceries = 400
        transport = 100
        utilities = 150
        dining = 300
    
    return {
        "housing": housing_amount,
        "housing_percentage": round(housing_pct, 1),
        "savings": savings_amount,
        "savings_percentage": savings_pct,
        "investments": investment_amount,
        "investments_percentage": investment_pct,
        "essential_expenses": expenses_amount,
        "essential_percentage": expenses_pct,
        "emergency_fund": emergency_amount,
        "emergency_percentage": emergency_pct,
        "breakdown": {
            "groceries": groceries,
            "transportation": transport,
            "utilities": utilities if housing_status == 'rent' else utilities // 2,
            "dining": dining,
            "healthcare": 150,
            "shopping": 200,
            "misc": 150
        }
    }

def generate_fallback_advice(salary, age, risk_tolerance, goals, housing_status, city, shared_accommodation, city_data):
    """Generate fallback advice with housing and location context"""
    salary_num = float(salary)
    
    # Get city name for display
    city_display = city.title() if city else "your city"
    city_info = city_data if city_data else CITY_COST_DATA["default"]
    
    # Calculate budget based on housing status
    budget = calculate_budget_breakdown(salary_num, housing_status, city_info, shared_accommodation)
    
    # Housing status message
    housing_message = ""
    if housing_status == 'own':
        housing_message = "✅ You already own a home! This frees up significant money for investments and wealth building."
    elif housing_status == 'living_with_family':
        housing_message = "🏠 Living with family gives you a massive savings advantage. Use this opportunity wisely!"
    else:
        if shared_accommodation:
            housing_message = f"🏢 You're sharing rent in {city_display}. This is a smart way to reduce housing costs."
        else:
            housing_message = f"🏢 You're renting in {city_display}. Let's optimize your budget for your location."
    
    advice = f"🏠 **YOUR HOUSING & LOCATION ANALYSIS**\n"
    advice += f"{housing_message}\n\n"
    
    if city:
        advice += f"📍 **{city_display} Cost of Living**\n"
        advice += f"• Cost Index: {city_info.get('overall_index', 50)}/100\n"
        advice += f"• Average 1BR Rent: ${city_info.get('rent_1br', 1500):,}/month\n"
        advice += f"• Utilities: ${city_info.get('utilities', 150):,}/month\n"
        advice += f"• Groceries: ${city_info.get('groceries', 400):,}/month\n"
        advice += f"• Transport: ${city_info.get('transport', 100):,}/month\n\n"
    
    advice += "💰 **PERSONALIZED BUDGET BREAKDOWN**\n"
    advice += f"Based on your ${salary_num:,}/month income in {city_display}:\n\n"
    advice += f"• **Housing** ({budget['housing_percentage']}%): ${budget['housing']:,}\n"
    
    if housing_status == 'rent' and city:
        advice += f"  - Rent (shared: {'Yes' if shared_accommodation else 'No'}): ${budget['housing']:,}\n"
        advice += f"  - Utilities: ${budget['breakdown']['utilities']:,}\n"
    
    advice += f"• **Essential Expenses** ({budget['essential_percentage']}%): ${budget['essential_expenses']:,}\n"
    advice += f"  - Groceries: ${budget['breakdown']['groceries']:,}\n"
    advice += f"  - Transportation: ${budget['breakdown']['transportation']:,}\n"
    advice += f"  - Healthcare: ${budget['breakdown']['healthcare']:,}\n"
    advice += f"  - Dining Out: ${budget['breakdown']['dining']:,}\n\n"
    
    advice += f"• **Savings** ({budget['savings_percentage']}%): ${budget['savings']:,}\n"
    advice += f"• **Investments** ({budget['investments_percentage']}%): ${budget['investments']:,}\n"
    advice += f"• **Emergency Fund** ({budget['emergency_percentage']}%): ${budget['emergency_fund']:,}\n"
    advice += f"• **Discretionary**: ${int(salary_num * 0.1):,}\n\n"
    
    advice += "📊 **INVESTMENT STRATEGY**\n"
    advice += f"With your {risk_tolerance} risk tolerance and housing situation:\n\n"
    
    if housing_status == 'own':
        advice += "**Homeowner Advantage:**\n"
        advice += "• Consider a HELOC for investment opportunities\n"
        advice += "• Allocate 5% of home value annually for maintenance\n"
        advice += "• Look into mortgage acceleration strategies\n\n"
        investment_amount = budget['investments'] + budget['savings'] // 2
    elif housing_status == 'living_with_family':
        advice += "**Family Living Advantage:**\n"
        advice += "• Aggressive saving: Aim for 50% savings rate\n"
        advice += "• Start a down payment fund: $1,000+/month\n"
        advice += "• Build 12-month emergency fund quickly\n\n"
        investment_amount = budget['investments'] + budget['savings'] // 3
    else:
        advice += "**Renter's Strategy:**\n"
        advice += "• Start a separate \"Future Home\" fund\n"
        advice += "• Consider moving to lower-cost areas\n"
        advice += "• Look into first-time home buyer programs\n\n"
        investment_amount = budget['investments']
    
    advice += f"**Monthly Investment Allocation:** ${investment_amount:,}\n"
    advice += f"• Low-Risk (40%): ${int(investment_amount * 0.4):,} - Bonds, HYSA\n"
    advice += f"• Medium-Risk (40%): ${int(investment_amount * 0.4):,} - Index Funds, ETFs\n"
    advice += f"• High-Risk (20%): ${int(investment_amount * 0.2):,} - Growth Stocks, REITs\n\n"
    
    advice += "🎯 **HOUSING-SPECIFIC GOALS**\n"
    
    if housing_status == 'own':
        advice += "1️⃣ Home Equity: Aim to pay off mortgage 5 years early\n"
        advice += f"2️⃣ Renovation Fund: Save ${int(salary_num * 0.1):,}/month for improvements\n"
        advice += "3️⃣ Property Tax Optimization: Review assessment annually\n"
    elif housing_status == 'living_with_family':
        advice += f"1️⃣ Independence Timeline: Save ${int(salary_num * 0.3):,}/month for move-out fund\n"
        advice += f"2️⃣ Down Payment Goal: ${int(salary_num * 12 * 2):,} in 2 years\n"
        advice += "3️⃣ Credit Building: Establish strong credit for future mortgage\n"
    else:
        months_to_save = 24
        down_payment_target = int(salary_num * 12 * 0.2)  # 20% of annual income
        advice += f"1️⃣ First Home Down Payment: Save ${down_payment_target:,} in {months_to_save} months\n"
        advice += f"   → Monthly contribution: ${int(down_payment_target / months_to_save):,}\n"
        advice += "2️⃣ Rent-to-Own: Explore lease-to-own opportunities\n"
        advice += "3️⃣ Location Optimization: Consider nearby affordable areas\n\n"
    
    advice += "🚀 **CITY-SMART TIPS**\n"
    
    if city:
        if city_info.get('overall_index', 50) > 80:
            advice += f"• {city_display} is expensive! Maximize remote work opportunities\n"
            advice += "• Consider moving to nearby affordable suburbs\n"
            advice += "• Use public transit to save on parking/car costs\n"
        elif city_info.get('overall_index', 50) < 40:
            advice += f"• {city_display} has low costs - accelerate your savings!\n"
            advice += "• Consider buying property sooner rather than later\n"
            advice += "• Your dollar goes further - invest the difference\n"
        else:
            advice += f"• {city_display} has moderate costs - balance is key\n"
            advice += "• Compare costs across neighborhoods\n"
            advice += "• Take advantage of local tax credits\n"
    else:
        advice += "• Track your specific city expenses for 3 months\n"
        advice += "• Use cost of living calculators when moving\n"
        advice += "• Join local personal finance groups\n\n"
    
    advice += "🎮 **GAMIFICATION MILESTONES**\n"
    
    if housing_status == 'own':
        advice += "🏆 Level 1: Home maintenance fund: $5,000\n"
        advice += "🏆 Level 2: Mortgage prepayment: 1 extra payment/year\n"
        advice += "🏆 Level 3: Home value increase: 10%\n"
        advice += "🏆 Level 4: Rental property investment\n"
        advice += "🏆 Level 5: Mortgage-free\n"
    elif housing_status == 'living_with_family':
        advice += "🏆 Level 1: $10,000 in move-out fund\n"
        advice += "🏆 Level 2: 6 months emergency fund\n"
        advice += "🏆 Level 3: First $25,000 for down payment\n"
        advice += "🏆 Level 4: Pre-approved for mortgage\n"
        advice += "🏆 Level 5: Keys to first home!\n"
    else:
        advice += "🏆 Level 1: 3 months rent in emergency fund\n"
        advice += "🏆 Level 2: First $10,000 in down payment fund\n"
        advice += "🏆 Level 3: Credit score > 750\n"
        advice += "🏆 Level 4: $50,000 in home savings\n"
        advice += "🏆 Level 5: First home purchase!\n"
    
    return advice

@app.errorhandler(404)
def not_found(error):
    return jsonify({"success": False, "error": "Endpoint not found"}), 404

@app.errorhandler(500)
def internal_error(error):
    return jsonify({"success": False, "error": "Internal server error"}), 500

if __name__ == '__main__':
    port = int(os.getenv('PORT', 5001))
    print("="*60)
    print("🚀 SmartSalary AI Advisor Backend - Housing & Location Edition")
    print("="*60)
    print(f"📡 Starting server on port {port}...")
    print(f"🔑 HF_TOKEN configured: {bool(HF_TOKEN)}")
    print(f"🌐 API endpoint: http://localhost:{port}/api")
    print(f"🏠 Housing status support: Own, Rent, Living with Family")
    print(f"📍 City database: {len(CITY_COST_DATA)-1} cities available")
    print(f"📝 Health check: http://localhost:{port}/api/health")
    print(f"🏙️  Cities list: http://localhost:{port}/api/cities")
    print("="*60)
    app.run(debug=True, port=port, host='0.0.0.0')