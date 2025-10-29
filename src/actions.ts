'use server';
import { LRUCache } from 'lru-cache';
import { cachified, totalTtl } from '@epic-web/cachified';

const lruInstance = new LRUCache({ max: 1000 });

const lru = {
  set(key, value) {
    const ttl = totalTtl(value?.metadata);
    return lruInstance.set(key, value, {
      ttl: ttl === Infinity ? undefined : ttl,
      start: value?.metadata?.createdTime,
    });
  },
  get(key) {
    return lruInstance.get(key);
  },
  delete(key) {
    return lruInstance.delete(key);
  },
};

const getPost = async (postId: string = '0') => {
  const result = await fetch(
    `https://jsonplaceholder.typicode.com/posts/${postId}`
  );
  const response = await result.json();

  return response;
};

export async function handlePost(previousState, formData) {
  const postId = formData.get('postId');

  return cachified({
    key: `post-${postId}`,
    cache: lru,
    async getFreshValue() {
      const response = await getPost(postId);
      return { postId, ...response };
    },
    /* 5 minutes until cache gets invalid
     * Optional, defaults to Infinity */
    ttl: 300_000,
  });
}
