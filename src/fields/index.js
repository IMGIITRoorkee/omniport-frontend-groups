import React from 'react'

import { TextArea } from 'semantic-ui-react'

import { Editor } from '@tinymce/tinymce-react'

export const RTField = props => (	 
  <Editor
    apikey={process.env.REACT_APP_TINYMCE_API_KEY || ''}
    init={{
      menubar: false,
      plugins: [
        'advlist autolink lists link image charmap print preview anchor',
        'searchreplace visualblocks code fullscreen',
        'insertdatetime media table paste code help wordcount'
        ],
    }}
    initalValue="None"
    value={props.field}
    textareaName={props.field}
    onChange={props.handleEditorChange}
    disabled={props.disabled}
    inline={props.inline}
  />    
)

export const Textfield = props => ( 
  <TextArea
    autoHeight
    name={props.name}
    value={props.field}
    onChange={props.handleChange}
  />  
)

