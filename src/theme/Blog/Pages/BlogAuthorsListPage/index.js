import React from 'react';
import {PageMetadata} from '@docusaurus/theme-common';
import BlogAuthorsListPage from '@theme-original/Blog/Pages/BlogAuthorsListPage';

export default function BlogAuthors(props) {
  return (
    <>
      <BlogAuthorsListPage {...props} />
      <PageMetadata description="Meet the contributors to the Phoenix Code blog and browse the tutorials, release notes and articles each author has written." />
    </>
  );
}
