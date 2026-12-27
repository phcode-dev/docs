import React from 'react';
import {PageMetadata} from '@docusaurus/theme-common';
import BlogTagsPostsPage from '@theme-original/BlogTagsPostsPage';
import {collectionTitle, collectionDescription} from '@site/src/blogMetadata';

export default function TagPosts(props) {
  const page = props.listMetadata.page;
  const topic = collectionTitle(`tagged “${props.tag.label}”`, page);
  const description = page === 1 && props.tag.description
    ? props.tag.description
    : collectionDescription(`Phoenix Code posts ${topic}`, props.items);
  return (
    <>
      <BlogTagsPostsPage {...props} />
      <PageMetadata title={`Posts ${topic}`} description={description} />
    </>
  );
}
