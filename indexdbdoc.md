# userstbl
- id unique
- name
- email
- passwordHash (md5)
- createdAt

# assessments
- id unique
- userId (one who submitted the assessment)
- data ( the assessment json data )

# comments
- id
- message
- userId
- name
