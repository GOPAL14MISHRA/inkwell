import React from 'react'
import { Editor } from '@tinymce/tinymce-react'
import { Controller } from 'react-hook-form'

function RTE({name,control,label,defaultValue=""}) {

    return (
        <div className='w-full'>
       {label && <label className='inline-block mb-1 pl-1'>{label}</label>}
       <Controller
       name={name||"content"}
       control={control}
       render={({field:{onChange}})=>(
        <Editor
       apiKey='mou3efn64zz851w6e68ldknioeorid17skqzqtcohqg9zm3u'
        initialValue={defaultValue}
        init={{
            initialValue:defaultValue,
            height:500,
            menubar:false,
            plugins:[
                 "image",
                "advlist",
                "autolink",
                "lists",
                "link",
                "charmap",
                "preview",
                "anchor",
                "searchreplace",
                "visualblocks",
                "code",
                "fullscreen",
                "insertdatetime",
                "media",
                "table",
                "help",
                "wordcount",
            ],
            toolbar:"undo redo | formatselect | bold italic underline |\
              alignleft aligncenter alignright alignjustify | \
              bullist numlist outdent indent  | removeformat  | help",
            content_style:"body { font-family:Helvetica,Arial,sans-serif; font-size:14px }"
        }}
      
        onEditorChange={onChange}
       />
        )}
    />
        </div>
    )
}

export default RTE
