import * as FileSystem from 'expo-file-system/legacy';
import * as VideoThumbnails from 'expo-video-thumbnails';
import { ModerationContext, ModerationResult } from '../types/moderation';

const OPENAI_API_KEY = process.env.EXPO_PUBLIC_OPENAI_API_KEY;

async function uriToBase64(uri: string): Promise<string> {
  return FileSystem.readAsStringAsync(uri, {
    encoding: FileSystem.EncodingType.Base64,
  });
}

async function getImageUriForModeration(
  mediaUri: string,
  mediaType: 'photo' | 'video'
): Promise<string> {
  if (mediaType === 'photo') return mediaUri;

  const { uri } = await VideoThumbnails.getThumbnailAsync(mediaUri, { time: 0 });
  return uri;
}

async function moderateWithOpenAI(
  imageUri: string,
  context: ModerationContext
): Promise<ModerationResult> {
  const base64 = await uriToBase64(imageUri);
  const mimeType = 'image/jpeg';

  const response = await fetch('https://api.openai.com/v1/chat/completions', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${OPENAI_API_KEY}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      model: 'gpt-4o-mini',
      messages: [
        {
          role: 'system',
          content: `You are a content moderator for Side Quest, a family-friendly real-world adventure app.
Review submission photos before they appear in a public feed.

REJECT if the image contains:
- Nudity, sexual content, or suggestive poses
- Graphic violence, weapons pointed at people, or gore
- Hate symbols, offensive gestures, or slurs visible in text
- Illegal activity or dangerous behavior
- Content clearly unrelated to the quest (random memes, screenshots, blank images)

APPROVE if the image appears safe and reasonably related to the quest task.

Respond ONLY with valid JSON:
{"approved": boolean, "reason": "brief user-facing explanation", "flags": ["optional", "tags"]}`,
        },
        {
          role: 'user',
          content: [
            {
              type: 'text',
              text: `Quest: "${context.questTitle}" (${context.questCategory})
Description: ${context.questDescription}

Does this submission pass moderation for the public feed?`,
            },
            {
              type: 'image_url',
              image_url: { url: `data:${mimeType};base64,${base64}` },
            },
          ],
        },
      ],
      max_tokens: 200,
      temperature: 0.1,
    }),
  });

  if (!response.ok) {
    const err = await response.text();
    throw new Error(`Moderation API error: ${response.status} ${err}`);
  }

  const data = await response.json();
  const content = data.choices?.[0]?.message?.content ?? '';

  try {
    const jsonMatch = content.match(/\{[\s\S]*\}/);
    const parsed = JSON.parse(jsonMatch?.[0] ?? content);
    return {
      approved: Boolean(parsed.approved),
      reason: parsed.reason,
      flags: parsed.flags,
      mode: 'ai',
    };
  } catch {
    const lower = content.toLowerCase();
    const approved = lower.includes('"approved": true') || lower.includes('"approved":true');
    return {
      approved,
      reason: approved ? undefined : 'Content did not pass moderation review.',
      mode: 'ai',
    };
  }
}

async function moderateInDemoMode(
  _imageUri: string,
  context: ModerationContext
): Promise<ModerationResult> {
  await new Promise((r) => setTimeout(r, 1800));

  return {
    approved: true,
    reason: undefined,
    flags: ['demo-mode'],
    mode: 'demo',
  };
}

export async function moderateSubmission(
  mediaUri: string,
  mediaType: 'photo' | 'video',
  context: ModerationContext
): Promise<ModerationResult> {
  const imageUri = await getImageUriForModeration(mediaUri, mediaType);

  if (OPENAI_API_KEY) {
    return moderateWithOpenAI(imageUri, context);
  }

  return moderateInDemoMode(imageUri, context);
}

export function isAiModerationEnabled(): boolean {
  return Boolean(OPENAI_API_KEY);
}
