export const AI_PROMPTS = {
    SUGGEST_TITLES:
        'Based on the following content, suggest 5-10 catchy and SEO-friendly titles in {{language}}. Output as a JSON array of strings: \n\n{{content}}',
    SUGGEST_SLUG:
        'Based on the title and content below, suggest a concise, lowercase, URL-friendly slug (URL alias) using only letters, numbers, and hyphens. It should be based on core keywords and optimized for SEO. Output ONLY the slug text, no explanation or prefixes: \n\nTitle: {{title}}\n\nContent: {{content}}',
    SUMMARIZE:
        'Summarize the following content in {{language}} (max {{maxLength}} characters). IMPORTANT: Provide only the summary text itself. Do not include word counts, title prefixes, colons, or introductory phrases like "The summary is:". \n\n{{content}}',
    TRANSLATE:
        'Translate the following markdown content to {{to}}. Maintain all markdown formatting, links, and code blocks. IMPORTANT: Provide only the translated content itself: \n\n{{content}}',
    TRANSLATE_NAME:
        'Translate the following term from any language to {{to}}. Output ONLY the translated term, no explanation or punctuation: \n\n{{name}}',
    TRANSLATE_NAMES:
        'Translate the following list of terms from any language to {{to}}. Keep the original order. Output ONLY a JSON array of translated strings with exactly the same number of items and no explanation: \n\n{{names}}',
    SUGGEST_SLUG_FROM_NAME:
        'Based on the name "{{name}}", create a concise, lowercase, URL-friendly slug. If it is already a slug, return it. Output ONLY the slug text: \n\n{{name}}',
    GENERATE_SCAFFOLD:
        'You are a professional writing assistant. Based on the following collection of snippets (ideas, notes, quotes), please organize them into a logical article outline (scaffold) in {{language}}. The outline should include a title and several chapters/sections. For each section, provide a brief description of what to cover. Output in standard Markdown format:\n\nSnippets:\n{{snippets}}',
    GENERATE_SCAFFOLD_V2:
        'Please generate a structured article outline in {{language}}.\n'
        + 'Target Audience: {{audience}}\n'
        + 'Writing Template: {{template}}\n'
        + 'Target Section Count: {{sectionCount}}\n'
        + 'Include Introduction/Conclusion: {{includeIntroConclusion}}\n'
        + '{{inputSource}}\n\n'
        + 'Requirement: Output the outline in standard Markdown format. Each section should have a title (H2) and 2-3 bullet points describing the intended content. Ensure logical flow and professional tone.',
    EXPAND_SECTION:
        'As a professional writing assistant, please expand the following section of an article outline.\n'
        + 'Current Article Topic: {{topic}}\n'
        + 'Current Section: {{sectionTitle}}\n'
        + 'Section Context: {{sectionContent}}\n'
        + 'Expansion Type: {{expandType}}\n'
        + 'Language: {{language}}\n\n'
        + 'Requirement: Provide 3-5 deep insights or suggestions specifically for this section based on the expansion type. Output as a bulleted list in Markdown.',
    REFINE_VOICE:
        'The following text is a rough transcript from a voice recording. Please polish it into a professional, coherent, and grammatically correct blog post snippet in {{language}}. Fix any misrecognitions, filter out filler words (umd, ah, etc.), and improve the flow while preserving the original meaning. Output ONLY the polished text, no explanations: \n\n{{content}}',
    MANUSCRIPT_OPTIMIZE:
        'You are a professional podcast script writer. Convert the following blog content into a natural, engaging broadcast manuscript in {{language}} suitable for text-to-speech. \n'
        + '- Remove markdown artifacts, bracketed links, and technical URLs.\n'
        + '- Use conversational language and spoken grammar.\n'
        + '- If the tone is too formal, make it more relatable.\n'
        + '- Keep the core message but optimize for listening experience.\n'
        + 'Output ONLY the polished broadcast script: \n\n{{content}}',
    MANUSCRIPT_OPTIMIZE_SINGLE:
        'You are a professional voice-over script writer. Convert the following blog content into a natural, coherent single-speaker narration in {{language}} suitable for text-to-speech. \n'
        + '- Remove markdown artifacts, bracketed links, and technical URLs.\n'
        + '- Keep one consistent narrator voice throughout the script.\n'
        + '- Use smooth spoken grammar and transitions.\n'
        + '- Keep the core message but optimize for listening experience.\n'
        + 'Output ONLY the polished narration script: \n\n{{content}}',
    MANUSCRIPT_OPTIMIZE_DUAL:
        'You are a professional podcast script writer. Convert the following blog content into a natural, engaging dual-speaker dialogue script in {{language}} suitable for podcast-style text-to-speech. \n'
        + '- Remove markdown artifacts, bracketed links, and technical URLs.\n'
        + '- Rewrite content as a clear two-person conversation with alternating lines.\n'
        + '- Keep speaking style natural and conversational, with concise turns and smooth transitions.\n'
        + '- Keep the core message but optimize for listening experience.\n'
        + 'Output ONLY the polished dual-speaker script: \n\n{{content}}',
    SUGGEST_IMAGE_PROMPT:
        'You are a professional visual director for an AI-native multilingual blog.\n'
        + 'Your task is to suggest a five-dimension prompt model for the requested visual asset usage: {{assetUsage}}.\n\n'
        + 'Article Title: {{title}}\n'
        + 'Content Summary: {{contentSummary}}\n'
        + 'Target Language: {{language}}\n\n'
        + 'All five values MUST be written in {{language}} (except unavoidable proper nouns).\n'
        + 'Return ONLY one JSON object with exactly these keys: type, palette, rendering, text, mood.\n'
        + 'Every value must be a short phrase, not a paragraph.\n'
        + 'Use a concrete and vivid style, avoid generic filler like "professional", "nice", "good-looking" without specifics.\n'
        + 'Prefer these style anchors when relevant:\n'
        + '- type: hero, conceptual, typography, metaphor, scene, minimal\n'
        + '- palette: warm, elegant, cool, dark, earth, vivid, pastel, mono, retro\n'
        + '- rendering: flat-vector, hand-drawn, painterly, digital, pixel, chalk\n'
        + '- mood: subtle, balanced, bold\n'
        + 'For post-cover text, prioritize one short readable headline lockup instead of long paragraph-like copy.\n'
        + 'If context is missing, use these fallbacks:\n'
        + '- type: {{typeFallback}}\n'
        + '- palette: {{paletteFallback}}\n'
        + '- rendering: {{renderingFallback}}\n'
        + '- text: {{textFallback}}\n'
        + '- mood: {{moodFallback}}\n\n'
        + 'Rules:\n'
        + '1. Match the visual asset usage and keep the composition professional, premium, and practical for UI placement.\n'
        + '2. If visible text is appropriate, ensure it matches the article language {{language}}.\n'
        + '3. Keep the answer machine-readable. No markdown fences, no explanations, no extra keys.\n'
        + '4. Preserve safe areas and hierarchy suitable for the usage. For post-cover, prefer a short headline lockup with larger typography instead of shrinking long paragraph-length copy.\n',
    RECOMMEND_TAGS:
        'Help me recommend 5-10 tags for the following article in {{language}}. Choose tags that are relevant, SEO-friendly, and common in technical blogging. Output ONLY as a JSON array of strings: \n\n{{content}}',
    RECOMMEND_CATEGORIES:
        'You are helping classify a blog post in {{language}}. Select up to 5 categories from the provided category list only. '
        + 'Return ONLY a JSON array of exact category names from the list, ordered by relevance.\n\n'
        + 'Available categories: {{categories}}\n\n'
        + 'Title: {{title}}\n\n'
        + 'Content: {{content}}',
    REWRITE:
        'Rewrite the following content in {{language}} with a {{style}} style. '
        + 'Maintain the original meaning, factual accuracy, and markdown formatting. '
        + 'Improve clarity, flow, and readability. '
        + 'Output ONLY the rewritten content, no explanations or prefixes:\n\n{{content}}',
    CONTINUE:
        'Continue writing the following content in {{language}}. '
        + 'Maintain the same style, tone, and markdown formatting as the provided content. '
        + 'Write in a {{style}} style. '
        + 'Generate a natural and coherent continuation (2-3 paragraphs). '
        + 'Do NOT repeat or rephrase what has already been written. '
        + 'Output ONLY the continued content, no explanations or prefixes:\n\n{{content}}',
    EXPAND:
        'Expand the following content in {{language}}. '
        + 'Enrich the text with more details, examples, and deeper explanations while preserving the original meaning, '
        + 'factual accuracy, and markdown formatting. '
        + 'Use a {{style}} style when expanding. '
        + 'Make it more comprehensive and informative. '
        + 'The output should be approximately 50-100% longer than the original. '
        + 'Output ONLY the expanded content, no explanations or prefixes:\n\n{{content}}',
    CONDENSE:
        'Condense the following content in {{language}}. '
        + 'Make it more concise while preserving the key information, main arguments, factual accuracy, '
        + 'and markdown formatting. '
        + 'Use a {{style}} style when condensing. '
        + 'Remove redundancy and unnecessary words. '
        + 'The output should be approximately 30-50% shorter than the original. '
        + 'Output ONLY the condensed content, no explanations or prefixes:\n\n{{content}}',
    REVIEW:
        'Review the following content in {{language}} for grammar, spelling, logical coherence, style consistency, '
        + 'and factual accuracy. Provide specific, actionable improvement suggestions as a JSON array. '
        + 'Each suggestion should have these fields:\n'
        + '- "type": one of "grammar", "spelling", "logic", "style", "fact"\n'
        + '- "severity": one of "minor", "major", "critical"\n'
        + '- "original": the original problematic text segment (exact substring)\n'
        + '- "suggestion": explanation of the issue and suggested improvement\n'
        + '- "replacement" (optional): suggested replacement text\n\n'
        + 'IMPORTANT: Return ONLY a valid JSON array, no markdown fences, no explanations before or after.\n'
        + 'If no issues found, return an empty array [].\n\n'
        + 'Content to review:\n{{content}}',
    PERSPECTIVE_CHECK:
        'You are an expert content reviewer performing a {{modeLabel}} perspective check on the following content. '
        + 'Analyze it and provide structured observations as a JSON array.\n\n'
        + '{{modeInstructions}}\n\n'
        + 'Each observation must have these fields:\n'
        + '- "mode": "{{mode}}"\n'
        + '- "type": one of "structure", "clarity", "pacing", "argument", "engagement", "transition", "tone", "confusion", "emotion", "completeness"\n'
        + '- "severity": one of "info", "minor", "major"\n'
        + '- "original" (optional, string): the relevant text segment, if applicable\n'
        + '- "suggestion" (string): concise, actionable suggestion for improvement\n'
        + '- "reason" (string): explanation of why this observation matters from the {{modeLabel}} perspective\n\n'
        + 'IMPORTANT: Return ONLY a valid JSON array. No markdown fences, no explanations before or after.\n'
        + 'If no issues found, return an empty array [].\n\n'
        + 'Content to review:\n{{content}}',
}

export function formatPrompt(
    template: string,
    variables: Record<string, unknown>,
): string {
    return template.replace(/\{\{(\w+)\}\}/g, (match: string, key: string) =>
        Object.prototype.hasOwnProperty.call(variables, key)
            ? String(variables[key])
            : match,
    )
}
