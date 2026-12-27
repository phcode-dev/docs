import React from 'react';
import {PageMetadata} from '@docusaurus/theme-common';
import BlogTagsListPage from '@theme-original/BlogTagsListPage';

export default function BlogTopics(props) {
  return (
    <>
      <BlogTagsListPage {...props} />
      <PageMetadata description="Browse the Phoenix Code blog by topic, from HTML, CSS and Live Preview to image tools, Git and editor updates." />
    </>
  );
}
