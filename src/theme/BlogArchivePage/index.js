import React from 'react';
import {PageMetadata} from '@docusaurus/theme-common';
import BlogArchivePage from '@theme-original/BlogArchivePage';

export default function BlogArchive(props) {
  return (
    <>
      <BlogArchivePage {...props} />
      <PageMetadata description="Find Phoenix Code blog posts by year and date, including earlier releases, editor tips and step-by-step web development tutorials." />
    </>
  );
}
