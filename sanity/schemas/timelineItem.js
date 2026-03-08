export default {
  name: 'timelineItem',
  title: 'Timeline Item',
  type: 'document',
  fields: [
    { name: 'title', title: 'Title', type: 'string' },
    { name: 'date', title: 'Date', type: 'string' },
    { name: 'short', title: 'Short', type: 'string' },
    { name: 'description', title: 'Description', type: 'text' },
    { name: 'media', title: 'Media', type: 'object', fields: [
      { name: 'image', title: 'Image filename', type: 'string' },
      { name: 'video', title: 'Video URL', type: 'url' }
    ] }
  ]
}
