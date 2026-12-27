/**
 * Adapted from @docusaurus/theme-classic's BlogListPage.
 * Copyright (c) Facebook, Inc. and its affiliates. MIT license.
 */
import React from 'react';
import {HtmlClassNameProvider, PageMetadata, ThemeClassNames} from '@docusaurus/theme-common';
import BlogLayout from '@theme/BlogLayout';
import BlogListPaginator from '@theme/BlogListPaginator';
import BlogPostItems from '@theme/BlogPostItems';
import BlogListPageStructuredData from '@theme/BlogListPage/StructuredData';
import SearchMetadata from '@theme/SearchMetadata';
import {collectionTitle, collectionDescription} from '@site/src/blogMetadata';

export default function BlogListPage(props) {
  const {metadata, sidebar, items} = props;
  const {blogTitle, blogDescription, page} = metadata;
  const title = collectionTitle(blogTitle, page);
  const description = page > 1 ? collectionDescription(title, items) : blogDescription;
  const classes = [ThemeClassNames.wrapper.blogPages, ThemeClassNames.page.blogListPage];
  return (
    <HtmlClassNameProvider className={classes.join(' ')}>
      <PageMetadata title={title} description={description} />
      <SearchMetadata tag="blog_posts_list" />
      <BlogListPageStructuredData {...props} />
      <BlogLayout sidebar={sidebar}>
        <h1>{title}</h1>
        <BlogPostItems items={items} />
        <BlogListPaginator metadata={metadata} />
      </BlogLayout>
    </HtmlClassNameProvider>
  );
}
