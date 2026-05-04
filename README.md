This project implement a schema-driven page renderer using Next.js. Instaed of hardcoding UI Layouts, the entire page is generated dynamically from JSON schema.

The goal is to demonstarate: 
- Component abstraction
- Clean Scehma design
- Dynamic rendering
- Reordering without code changes

CORE IDEA: 
/schema/page.schema.json
{
    "id:"hero-1",
    "type":"hero",
    ...
}
The renderer:
- Reads the schema
- Map type, React Component
- Renders section in order

ARCHITECTURE:
components/
sections/
Hero/
LogoStrip/
SplitText/
FeatureGrid/
CTACenter/
MetricsTestimonials/
Footer/

schema/
page.schema.json

compoents/registry.ts
app/page.tsx


HOW RENDERER WORKS:

1. JSON Schema is imported
2. Each Section is looped
3. Compoennt is picked from registry
4. Props are passed dynamically

RENDERING WITHOUT CODE CHANGES:

To Change Layout:

[
    {"type" :"hero"},
    {"type" : "featureGrid"},
    ...
]
just reorder JSON - UI updates automatically

Component Design Decisions -
- Reusable Sections
- Same component used with different data
- No Hardcoded content
- Clear sepeartion of:
    - structure(schema)
    - presentation(Components)

WHAT I FOCUSED ON:
- Strong component abstraction
- Clean JSON Schema
- Extensible renderer
- Matching figma layout and hierarchy

WHAT WOULD I IMPROVE:
- Add CMS Integration
- Improves Accessbility
- Add responsive fine-tuning
- Convert logo to SVG assets

RUN LOCALLY:
- npm install
- npm run dev

DEPLOYEMENT: 
Can be deployed on vercel or netlify

CONCLUSION:
This project demonstartes how a scehma-first approch enables:
- Faster iteration
- Non developer control
- Scalable UI systems