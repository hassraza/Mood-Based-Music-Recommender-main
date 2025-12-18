#!/usr/bin/env node

/**
 * Quick fix for Gemini API issues
 * This script helps identify which model works with your API key
 */

const dotenv = require('dotenv');
const { GoogleGenerativeAI } = require('@google/generative-ai');

dotenv.config();

const apiKey = process.env.GEMINI_API_KEY;

if (!apiKey || apiKey === 'your_gemini_api_key_here') {
    console.error('❌ GEMINI_API_KEY not set in .env');
    process.exit(1);
}

const modelsToTry = [
    'gemini-1.5-flash',
    'gemini-1.5-pro',
    'gemini-pro',
    'gemini-1.0-pro',
    'text-bison-001',
    'gemini-pro-vision',
    'models/gemini-1.5-flash-latest',
    'models/gemini-1.5-pro-latest'
];

async function testModel(modelName) {
    try {
        console.log(`\n🧪 Testing model: ${modelName}`);
        const genAI = new GoogleGenerativeAI(apiKey);
        const model = genAI.getGenerativeModel({ model: modelName });
        
        const response = await model.generateContent('test');
        console.log(`✅ ${modelName} WORKS! Use this in server.js`);
        return true;
    } catch (error) {
        const msg = error.message || error;
        if (msg.includes('404') || msg.includes('not found')) {
            console.log(`❌ ${modelName} - Not available (404)`);
        } else if (msg.includes('INVALID_ARGUMENT')) {
            console.log(`⚠️  ${modelName} - Invalid argument`);
        } else {
            console.log(`❌ ${modelName} - Error: ${msg.substring(0, 50)}`);
        }
        return false;
    }
}

async function findWorkingModel() {
    console.log('🔍 Finding which Gemini model works with your API key...\n');
    
    for (const model of modelsToTry) {
        const works = await testModel(model);
        if (works) {
            console.log(`\n✨ Found working model: ${model}`);
            console.log(`\nUpdate server.js line 36:`);
            console.log(`  model: "${model}"`);
            process.exit(0);
        }
    }
    
    console.log('\n❌ None of the models work with your current API key.');
    console.log('📌 Get a new API key from: https://aistudio.google.com/app/apikey');
}

findWorkingModel().catch(err => {
    console.error('Error:', err);
    process.exit(1);
});
