insert into model_pricing (provider, model_id, display_name, input_price_per_million, output_price_per_million, currency, supported_capabilities, status)
values
('OpenAI','gpt-4.1','GPT-4.1',null,null,'USD','["text","code"]'::jsonb,'DEMO'),
('OpenAI','gpt-4.1-mini','GPT-4.1 mini',null,null,'USD','["text"]'::jsonb,'DEMO'),
('Anthropic','claude-sonnet','Claude Sonnet',null,null,'USD','["text","analysis"]'::jsonb,'DEMO'),
('Google Gemini','gemini-2.5-flash','Gemini 2.5 Flash',null,null,'USD','["text","multimodal"]'::jsonb,'DEMO')
on conflict (model_id) do nothing;
