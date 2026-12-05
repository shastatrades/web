// web/src/nav/NavModal.tsx

import type { FC } from 'hono/jsx'
import { createRPC } from '@hono-api/be'
import type { AppType } from '@src/index'
import svgClose from '@src/svg/close.html?raw'
import { onNavModalToggle } from '@hono-directives'
import { datasetAuth, idNavModal } from '@src/lib/dom'
import { enumFormPages } from '@src/enums/formPages.enum'
import { currentObjectiveBoard } from '@src/enums/objectiveBoards.enum'


export default (() => {
  const rpc = createRPC<AppType>()
  const authDataset = datasetAuth()
  const navModalId = idNavModal().id

  return <>
    <div {...authDataset.attr('undefined')} id={navModalId} class="modal-wrapper modal-hidden">
      <button data-directive={onNavModalToggle(navModalId)} class="backdrop" type="button" />

      <div class="modal">
        <div class="header">
          <span>Navigation</span>
          <button
            class="close"
            type="button"
            data-directive={onNavModalToggle(navModalId)}
            dangerouslySetInnerHTML={{ __html: svgClose }} />
        </div>

        <div class="scroll">
          <a href={rpc['index'].$url().href} class="item anchor">Home</a>
          <a href={rpc['mastery'][':id?'].$url({ param: { id: '' } }).href} class="item anchor">Mastery</a>
          <a href={rpc['objectives'][':slug'].$url({ param: { slug: currentObjectiveBoard.slug } }).href} class="item anchor">Objectives</a>
          <a href={rpc['transparency'][':id?'].$url({ param: { id: '' } }).href} class="item anchor">Transparency</a>

          <div {...authDataset.attr('loading')} class="item title">Loading...</div>
          <a {...authDataset.attr('false')} href={rpc['sign-in'].$url().href} class="item anchor">Sign In</a>
          <a {...authDataset.attr('false')} href={rpc['sign-up'].$url().href} class="item anchor">Sign Up</a>
          <a {...authDataset.attr('true')} href={rpc.inbox[':variant?'].$url({ param: { variant: 'objective-activity' } }).href} class="item anchor">Inbox</a>
          <a {...authDataset.attr('true')} href={rpc['finance-notes'].$url().href} class="item anchor">Finance Notes</a>
          <a {...authDataset.attr('true')} href={rpc.forms[':variant?'].$url({ param: { variant: enumFormPages.ids[0] } }).href} class="item anchor">Forms</a>
          <a {...authDataset.attr('true')} href={rpc.visualizations.$url().href} class="item anchor">Visualizations</a>
          <a {...authDataset.attr('true')} href={rpc['edit-profile'].$url().href} class="item anchor">Edit Your Profile</a>
          <a {...authDataset.attr('true')} href={rpc['sign-out'].$url().href} class="item anchor">Sign Out</a>
        </div>
      </div>
    </div>
  </>
}) satisfies FC
