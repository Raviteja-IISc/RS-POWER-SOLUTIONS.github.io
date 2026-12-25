/* RS Power Solutions content model; JSON-only safe import. */
(function(global){
'use strict';
const sections=[
  {
    "key": "brand",
    "label": "Brand identity",
    "fields": [
      {
        "key": "name",
        "label": "Company name",
        "type": "text",
        "options": []
      },
      {
        "key": "initials",
        "label": "Logo initials",
        "type": "text",
        "options": []
      },
      {
        "key": "tagline",
        "label": "Tagline",
        "type": "text",
        "options": []
      },
      {
        "key": "copyright",
        "label": "Footer credit",
        "type": "text",
        "options": []
      }
    ]
  },
  {
    "key": "homepage",
    "label": "Homepage hero",
    "fields": [
      {
        "key": "eyebrow",
        "label": "Intro line",
        "type": "text",
        "options": []
      },
      {
        "key": "headline",
        "label": "Headline beginning",
        "type": "text",
        "options": []
      },
      {
        "key": "accent",
        "label": "Highlighted word(s)",
        "type": "text",
        "options": []
      },
      {
        "key": "headlineEnd",
        "label": "Headline ending",
        "type": "text",
        "options": []
      },
      {
        "key": "description",
        "label": "Description",
        "type": "textarea",
        "options": []
      },
      {
        "key": "primaryLabel",
        "label": "Primary button text",
        "type": "text",
        "options": []
      },
      {
        "key": "primaryLink",
        "label": "Primary button link",
        "type": "url",
        "options": []
      },
      {
        "key": "secondaryLabel",
        "label": "Secondary button text",
        "type": "text",
        "options": []
      },
      {
        "key": "secondaryLink",
        "label": "Secondary button link",
        "type": "url",
        "options": []
      }
    ]
  },
  {
    "key": "about",
    "label": "About & founder",
    "fields": [
      {
        "key": "eyebrow",
        "label": "Section label",
        "type": "text",
        "options": []
      },
      {
        "key": "title",
        "label": "Title",
        "type": "text",
        "options": []
      },
      {
        "key": "description",
        "label": "Description",
        "type": "textarea",
        "options": []
      },
      {
        "key": "card1Title",
        "label": "Card 1 title",
        "type": "text",
        "options": []
      },
      {
        "key": "card1Description",
        "label": "Card 1 description",
        "type": "textarea",
        "options": []
      },
      {
        "key": "card1Label",
        "label": "Card 1 button text",
        "type": "text",
        "options": []
      },
      {
        "key": "card1Link",
        "label": "Card 1 button link",
        "type": "url",
        "options": []
      },
      {
        "key": "card2Title",
        "label": "Card 2 title",
        "type": "text",
        "options": []
      },
      {
        "key": "card2Description",
        "label": "Card 2 description",
        "type": "textarea",
        "options": []
      },
      {
        "key": "card2Label",
        "label": "Card 2 button text",
        "type": "text",
        "options": []
      },
      {
        "key": "card2Link",
        "label": "Card 2 button link",
        "type": "url",
        "options": []
      }
    ]
  },
  {
    "key": "domains",
    "label": "Technology strip",
    "fields": [
      {
        "key": "title",
        "label": "Title",
        "type": "text",
        "options": []
      }
    ],
    "item": "technology"
  },
  {
    "key": "focusCopy",
    "label": "Services heading",
    "fields": [
      {
        "key": "eyebrow",
        "label": "Section label",
        "type": "text",
        "options": []
      },
      {
        "key": "title",
        "label": "Title",
        "type": "text",
        "options": []
      },
      {
        "key": "description",
        "label": "Description",
        "type": "textarea",
        "options": []
      }
    ]
  },
  {
    "key": "services",
    "label": "Services & focus areas",
    "fields": [
      {
        "key": "title",
        "label": "Title",
        "type": "text",
        "options": []
      },
      {
        "key": "mark",
        "label": "Short icon text (e.g. AI)",
        "type": "text",
        "options": []
      },
      {
        "key": "status",
        "label": "Status",
        "type": "select",
        "options": [
          "Exploration",
          "In development",
          "Pilot",
          "Available",
          "Hidden"
        ]
      },
      {
        "key": "description",
        "label": "Description",
        "type": "textarea",
        "options": []
      },
      {
        "key": "bullets",
        "label": "Key capabilities (one per line)",
        "type": "textarea",
        "options": []
      },
      {
        "key": "link",
        "label": "Link (HTTPS or relative page / anchor)",
        "type": "url",
        "options": []
      },
      {
        "key": "linkLabel",
        "label": "Link label",
        "type": "text",
        "options": []
      },
      {
        "key": "image",
        "label": "Optional image (HTTPS or images/ path)",
        "type": "image",
        "options": []
      }
    ],
    "item": "service"
  },
  {
    "key": "projectCopy",
    "label": "Projects heading",
    "fields": [
      {
        "key": "eyebrow",
        "label": "Section label",
        "type": "text",
        "options": []
      },
      {
        "key": "title",
        "label": "Title",
        "type": "text",
        "options": []
      },
      {
        "key": "description",
        "label": "Description",
        "type": "textarea",
        "options": []
      }
    ]
  },
  {
    "key": "products",
    "label": "Products & working demos",
    "fields": [
      {
        "key": "title",
        "label": "Title",
        "type": "text",
        "options": []
      },
      {
        "key": "anchor",
        "label": "Optional page anchor (e.g. testlab-product)",
        "type": "text",
        "options": []
      },
      {
        "key": "status",
        "label": "Status",
        "type": "select",
        "options": [
          "Browser demo",
          "Concept",
          "In development",
          "Pilot",
          "Available",
          "Hidden"
        ]
      },
      {
        "key": "description",
        "label": "Description",
        "type": "textarea",
        "options": []
      },
      {
        "key": "link",
        "label": "Link (HTTPS or relative page / anchor)",
        "type": "url",
        "options": []
      },
      {
        "key": "linkLabel",
        "label": "Link label",
        "type": "text",
        "options": []
      },
      {
        "key": "image",
        "label": "Optional image (HTTPS or images/ path)",
        "type": "image",
        "options": []
      },
      {
        "key": "artwork",
        "label": "Default illustration",
        "type": "select",
        "options": [
          "TestLab",
          "PowerLab",
          "Solar",
          "Generic"
        ]
      }
    ],
    "item": "product"
  },
  {
    "key": "concepts",
    "label": "Projects & future concepts",
    "fields": [
      {
        "key": "title",
        "label": "Title",
        "type": "text",
        "options": []
      },
      {
        "key": "anchor",
        "label": "Optional page anchor (e.g. iot-product)",
        "type": "text",
        "options": []
      },
      {
        "key": "status",
        "label": "Status",
        "type": "select",
        "options": [
          "Concept",
          "In development",
          "Browser demo",
          "Pilot",
          "Available",
          "Hidden"
        ]
      },
      {
        "key": "description",
        "label": "Description",
        "type": "textarea",
        "options": []
      },
      {
        "key": "link",
        "label": "Link (HTTPS or relative page / anchor)",
        "type": "url",
        "options": []
      },
      {
        "key": "linkLabel",
        "label": "Link label",
        "type": "text",
        "options": []
      },
      {
        "key": "image",
        "label": "Optional image (HTTPS or images/ path)",
        "type": "image",
        "options": []
      }
    ],
    "item": "project"
  },
  {
    "key": "approachCopy",
    "label": "Development approach",
    "fields": [
      {
        "key": "eyebrow",
        "label": "Section label",
        "type": "text",
        "options": []
      },
      {
        "key": "title",
        "label": "Title",
        "type": "text",
        "options": []
      },
      {
        "key": "description",
        "label": "Description",
        "type": "textarea",
        "options": []
      }
    ]
  },
  {
    "key": "steps",
    "label": "Development roadmap",
    "fields": [
      {
        "key": "title",
        "label": "Title",
        "type": "text",
        "options": []
      },
      {
        "key": "description",
        "label": "Description",
        "type": "textarea",
        "options": []
      }
    ],
    "item": "step"
  },
  {
    "key": "faqCopy",
    "label": "FAQ heading",
    "fields": [
      {
        "key": "eyebrow",
        "label": "Section label",
        "type": "text",
        "options": []
      },
      {
        "key": "title",
        "label": "Title",
        "type": "text",
        "options": []
      }
    ]
  },
  {
    "key": "faqs",
    "label": "Frequently asked questions",
    "fields": [
      {
        "key": "question",
        "label": "Question",
        "type": "text",
        "options": []
      },
      {
        "key": "answer",
        "label": "Answer",
        "type": "textarea",
        "options": []
      },
      {
        "key": "link",
        "label": "Link (HTTPS or relative page / anchor)",
        "type": "url",
        "options": []
      },
      {
        "key": "linkLabel",
        "label": "Link label",
        "type": "text",
        "options": []
      }
    ],
    "item": "question"
  },
  {
    "key": "resources",
    "label": "Articles, videos & resources",
    "fields": [
      {
        "key": "title",
        "label": "Title",
        "type": "text",
        "options": []
      },
      {
        "key": "category",
        "label": "Category",
        "type": "text",
        "options": []
      },
      {
        "key": "description",
        "label": "Description",
        "type": "textarea",
        "options": []
      },
      {
        "key": "link",
        "label": "Link (HTTPS or relative page / anchor)",
        "type": "url",
        "options": []
      },
      {
        "key": "linkLabel",
        "label": "Link label",
        "type": "text",
        "options": []
      },
      {
        "key": "image",
        "label": "Optional image (HTTPS or images/ path)",
        "type": "image",
        "options": []
      }
    ],
    "item": "resource"
  },
  {
    "key": "contact",
    "label": "Contact & social links",
    "fields": [
      {
        "key": "title",
        "label": "Title",
        "type": "text",
        "options": []
      },
      {
        "key": "description",
        "label": "Description",
        "type": "textarea",
        "options": []
      },
      {
        "key": "email",
        "label": "Public email",
        "type": "email",
        "options": []
      },
      {
        "key": "emailLabel",
        "label": "Email button label",
        "type": "text",
        "options": []
      },
      {
        "key": "linkedin",
        "label": "LinkedIn URL",
        "type": "url",
        "options": []
      },
      {
        "key": "linkedinLabel",
        "label": "LinkedIn button label",
        "type": "text",
        "options": []
      }
    ]
  },
  {
    "key": "footerLinks",
    "label": "Footer links",
    "fields": [
      {
        "key": "title",
        "label": "Title",
        "type": "text",
        "options": []
      },
      {
        "key": "link",
        "label": "Link (HTTPS or relative page / anchor)",
        "type": "url",
        "options": []
      }
    ],
    "item": "link"
  },
  {
    "key": "labCopy",
    "label": "Engineering lab introduction",
    "fields": [
      {
        "key": "eyebrow",
        "label": "Section label",
        "type": "text",
        "options": []
      },
      {
        "key": "title",
        "label": "Title",
        "type": "text",
        "options": []
      },
      {
        "key": "description",
        "label": "Description",
        "type": "textarea",
        "options": []
      }
    ]
  }
];
 function safeLink(v){
  if(typeof v!=='string'||!v.trim())return '';
  const x=v.trim();
  if(/^https:\/\//i.test(x)){
   try {const u=new URL(x);return u.protocol==='https:'&&!u.username&&!u.password?u.href:'';}catch{return '';}
  }
  // Only simple local paths / fragments. No traversal, executable schemes or protocol-relative URLs.
  if(/^(?:[a-zA-Z0-9_.-]+\/)*[a-zA-Z0-9_.-]+(?:#[a-zA-Z0-9_.-]+)?$/.test(x)&&!x.split('/').some(part=>part==='..'||part==='.'))return x;
  if(/^#[a-zA-Z0-9_.-]+$/.test(x))return x;
  return '';
 }
 function safeImage(v){const s=safeLink(v);return s&&(/^https:\/\//i.test(s)||/^images\/[a-zA-Z0-9_./-]+\.(?:jpe?g|png|webp|gif|avif)$/i.test(s))?s:'';}
 function validEmail(v){return typeof v==='string'&&/^[^\s@<>]+@[^\s@<>]+\.[^\s@<>]+$/.test(v)&&!/[?&#;]/.test(v);}
 function blank(section){return Object.fromEntries(section.fields.map(field=>[field.key,field.type==='select'?field.options[0]:'']));}
 function normalize(input){
  if(!input||typeof input!=='object'||Array.isArray(input))throw Error('Expected the RS Power Solutions content object.');
  const out={};
  for(const s of sections){
   if(!(s.key in input))throw Error('Content file is missing the '+s.label+' section.');
   const block=input[s.key];
   function row(raw){
    if(!raw||typeof raw!=='object'||Array.isArray(raw))throw Error('Invalid entry in '+s.label+'.');
    const rec={};
    for(const fld of s.fields){
     const v=raw[fld.key]??'';
     if(typeof v!=='string')throw Error(s.label+': '+fld.label+' must be text.');
     if(v.length>15000)throw Error(s.label+': '+fld.label+' is too long.');
     rec[fld.key]=v;
    }
    return rec;
   }
   if(s.item){if(!Array.isArray(block)||block.length>300)throw Error('Invalid list in '+s.label+'.');out[s.key]=block.map(row);}
   else out[s.key]=row(block);
  }
  return out;
 }
 function errors(content){
  const problems=[], anchors=new Set(['main','hero','about','services','projects','resources','contact','nav-links','hero-wave','hero-voltage','hero-current','hero-samples']);
  const pending=[];
  for(const s of sections){
   const rows=s.item?content[s.key]:[content[s.key]];
   rows.forEach((r,index)=>{
    const label=s.label+(s.item?' · '+(index+1):'');
    if(s.item&&!r[s.fields[0].key].trim())problems.push(label+': '+s.fields[0].label+' is required.');
    for(const fld of s.fields){
     const v=r[fld.key].trim();
     if(fld.type==='select'&&!fld.options.includes(v))problems.push(label+': choose a valid '+fld.label+'.');
     if(!v)continue;
     if(fld.type==='url'&&!safeLink(v))problems.push(label+': '+fld.label+' must be HTTPS or a safe relative link.');
     if(fld.type==='image'&&!safeImage(v))problems.push(label+': image must use HTTPS or an images/ path.');
     if(fld.type==='email'&&!validEmail(v))problems.push(label+': enter a valid email.');
     if(fld.key==='anchor'&&r.status!=='Hidden'){
      if(!/^[A-Za-z][A-Za-z0-9_-]*$/.test(v))problems.push(label+': anchor must start with a letter and contain only letters, numbers, hyphens or underscores.');
      else if(anchors.has(v))problems.push(label+': duplicate or reserved anchor “'+v+'”.');
      else anchors.add(v);
     }
     if(fld.type==='url'&&r.status!=='Hidden'&&v.startsWith('#'))pending.push([v.slice(1),label]);
    }
    if(s.key==='footerLinks'&&!safeLink(r.link))problems.push(label+': a footer link needs a URL.');
   });
  }
  pending.forEach(([id,label])=>{if(!anchors.has(id))problems.push(label+': anchor #'+id+' is not on the site. Update the link or restore the matching project anchor.');});
  if(!content.brand.name.trim()||!content.brand.initials.trim()||!content.homepage.headline.trim())problems.push('Brand identity and the homepage headline are required.');
  if(content.brand.initials.trim().length>4)problems.push('Brand initials: use at most four characters.');
  return problems;
 }
 function serialize(content){return 'window.RS_CONTENT = '+JSON.stringify(normalize(content),null,2)+';\n';}
 function parse(text){
  if(typeof text!=='string'||text.length>2e6)throw Error('Choose a content.js file under 2 MB.');
  const match=text.replace(/^\uFEFF/,'').trim().match(/^window\.RS_CONTENT\s*=\s*([\s\S]+);$/);
  const raw=match?match[1]:text;
  let parsed;try{parsed=JSON.parse(raw);}catch{throw Error('Not a valid RS content.js or JSON file.');}
  return normalize(parsed);
 }
 global.RSContentModel={sections,safeLink,safeImage,validEmail,blank,normalize,errors,serialize,parse};
})(typeof window!=='undefined'?window:globalThis);
