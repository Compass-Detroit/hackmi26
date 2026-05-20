import {defineField, defineType} from 'sanity'
import {CHALLENGE_SPONSOR_OPTIONS, type ChallengeSponsorValue} from './challengeSponsors'
import {portableTextPlainLength} from './portableTextUtils'

/** Plain-text character cap for portable text `description` — keep in sync with `src/lib/portableText.ts`. */
const DESCRIPTION_MAX_CHARS = 5000

export const hackathonProjectType = defineType({
  name: 'hackathonProject',
  title: 'Hackathon Project',
  type: 'document',
  fields: [
    defineField({
      name: 'title',
      type: 'string',
      title: 'Project Title',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'slug',
      type: 'slug',
      options: {source: 'title'},
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'team',
      type: 'reference',
      to: [{type: 'team'}],
      title: 'Team Name',
      description: 'The team that created this project.',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'description',
      type: 'array',
      of: [{type: 'block'}],
      title: 'Project Description',
      description: `Rich text. Plain text must be ${DESCRIPTION_MAX_CHARS} characters or fewer.`,
      validation: (Rule) =>
        Rule.custom((blocks) => {
          const len = portableTextPlainLength(blocks)
          if (len > DESCRIPTION_MAX_CHARS) {
            return `Description is too long (${len} characters). Maximum is ${DESCRIPTION_MAX_CHARS}.`
          }
          return true
        }),
    }),
    defineField({
      name: 'mainImage',
      type: 'image',
      title: 'Main Project Image/Screenshot',
      options: {hotspot: true},
    }),
    defineField({
      name: 'githubUrl',
      type: 'url',
      title: 'GitHub Repository',
    }),
    defineField({
      name: 'demoUrl',
      type: 'url',
      title: 'Live Demo Link',
    }),
    defineField({
      name: 'videoUrl',
      type: 'url',
      title: 'Project Video/Demo Link (e.g. YouTube, Loom)',
    }),
    defineField({
      name: 'technologies',
      type: 'array',
      of: [{type: 'string'}],
      title: 'Tech Stack',
    }),
    defineField({
      name: 'track',
      type: 'string',
      title: 'Hackathon Track (e.g. Best AI, Best UX)',
      description: 'Optional free-text prize or theme label. Prefer Awarding sponsor for sponsor challenge winners.',
    }),
    defineField({
      name: 'awardingSponsor',
      type: 'string',
      title: 'Awarding sponsor (challenge winner)',
      description:
        'Set only on the one winning project per sponsor AI challenge. Leave empty for all other submissions.',
      options: {
        list: CHALLENGE_SPONSOR_OPTIONS.map(({value, title}) => ({title, value})),
        layout: 'radio',
      },
      validation: (Rule) =>
        Rule.custom(async (value: ChallengeSponsorValue | undefined, context) => {
          if (!value) return true

          const client = context.getClient({apiVersion: '2024-12-01'})
          const documentId = context.document?._id?.replace(/^drafts\./, '')
          if (!documentId) return true

          const draftId = `drafts.${documentId}`
          const existingId = await client.fetch<string | null>(
            `*[
              _type == "hackathonProject" &&
              awardingSponsor == $sponsor &&
              !(_id in [$documentId, $draftId])
            ][0]._id`,
            {sponsor: value, documentId, draftId},
          )

          if (existingId) {
            const label =
              CHALLENGE_SPONSOR_OPTIONS.find((o) => o.value === value)?.title ??
              value
            return `Another project is already marked as the winner for ${label}. Clear that project first, or choose a different sponsor.`
          }

          return true
        }),
    }),
  ],
  preview: {
    select: {
      title: 'title',
      awardingSponsor: 'awardingSponsor',
      media: 'mainImage',
    },
    prepare({title, awardingSponsor, media}) {
      const sponsor = CHALLENGE_SPONSOR_OPTIONS.find((o) => o.value === awardingSponsor)
      return {
        title,
        subtitle: sponsor ? `Challenge winner · ${sponsor.title}` : undefined,
        media,
      }
    },
  },
})
