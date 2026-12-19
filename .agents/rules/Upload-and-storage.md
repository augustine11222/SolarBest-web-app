---
trigger: always_on
---

# SolarBest Energy — Upload & Storage

## Source
The PRD requires product images/video demos, review image uploads, installer geo-tagged images, job-completion uploads, warranty/support workflows, and cloud/object storage.

## Storage Architecture
Use object storage behind a storage abstraction. The PRD lists Cloudinary and generic object storage/CDN infrastructure.

Do not make the UI dependent on a specific storage vendor.

## Upload Categories
- product images
- product videos
- installer certifications
- installer verification documents
- job-completion photos
- geo-tagged installation evidence
- review images
- warranty documents
- support attachments

## Object Naming
Use generated identifiers rather than original filenames.

Example:
`{tenant}/{resourceType}/{resourceId}/{randomId}.{extension}`

Never trust user-provided paths.

## Access
Classify objects:
- public product media
- authenticated customer documents
- installer-only documents
- admin-only verification documents

Private files should use signed, time-limited access URLs.

## Validation
Validate:
- file size
- extension
- MIME type
- file signature where practical
- image dimensions where relevant

Reject unsupported types.

## Metadata
For operational evidence, store:
- uploader
- related entity
- upload timestamp
- storage key
- MIME type
- file size
- optional geolocation metadata when explicitly required by the workflow

## Geo-tagged Images
The PRD requires geo-tagged installation images. Treat location as sensitive operational data:
- collect only when required;
- protect it with authorization;
- avoid exposing exact coordinates publicly.

## Processing
Where required:
1. receive upload
2. validate
3. quarantine/process
4. transform/optimize
5. store
6. create database metadata record
7. publish usable URL/reference

## Deletion
Use soft deletion for records where auditability matters. Object deletion must not leave database records pointing to missing files unless explicitly marked unavailable.

## CDN
Public product media may be CDN-served. Private operational files must not be unintentionally cached publicly.
