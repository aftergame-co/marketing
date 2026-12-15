import { GroupsHero } from '@/sections/groups/GroupsHero'
import { GroupsPrimary } from '@/sections/groups/GroupsPrimary'
import { GroupsEmbed } from '@/sections/groups/GroupsEmbed'
import { GroupsSecondary } from '@/sections/groups/GroupsSecondary'
import { GroupsContact } from '@/sections/groups/GroupsContact'
import { pageMetadata } from '@/utils/site'

export const metadata = pageMetadata({
  path: '/groups',
  title: 'Tools for board game clubs and gaming groups',
  description:
    'Run your board game club or gaming group on Aftergame: schedule events, take RSVPs, log plays together and see your group’s stats.',
})

export default function Groups() {
  return (
    <main className="pt-20">
      <GroupsHero />
      <GroupsPrimary />
      <GroupsEmbed />
      <GroupsSecondary />
      <GroupsContact />
    </main>
  )
}
