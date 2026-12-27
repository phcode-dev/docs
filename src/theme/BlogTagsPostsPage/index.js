import React from 'react';
import {PageMetadata} from '@docusaurus/theme-common';
import BlogTagsPostsPage from '@theme-original/BlogTagsPostsPage';
import {collectionTitle, collectionDescription} from '@site/src/blogMetadata';

export default function TagPosts(props) {
  const {tag, listMetadata, items} = props;
  const title = collectionTitle(`Posts about ${tag.label}`, listMetadata.page);
  const description = listMetadata.page === 1 && tag.description
    ? tag.description
    : collectionDescription(`${title} on the Phoenix Code blog`, items);
  return (
    <>
      <BlogTagsPostsPage {...props} />
      <PageMetadata title={title} description={description} />
    </>
  );
}
