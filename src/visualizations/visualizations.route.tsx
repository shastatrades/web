// web/src/visualizations/visualizations.route.tsx

import { Hono } from 'hono'
import { css, Style } from 'hono/css'
import { authRoute } from '@src/auth/authRoute'
import { onPageTabChange } from '@hono-directives'
import { subPageHeroStyle } from '@src/lib/subPageHeroStyle'


export default new Hono()
  .get(
    async (c) => {
      const resAuthRoute = await authRoute(c)
      if (!resAuthRoute.authenticated) return c.redirect(resAuthRoute.redirect)

      return c.render(
        <>
          <title>Shasta Trades · Visualizations</title>
          <Style>{subPageHeroStyle}</Style>
          <Style>{style}</Style>

          <div data-directive={onPageTabChange('forms')} class="forms">
            <div class="sub-page-hero">
              <div class="bg"></div>
              <div class="header">
                <h1>Visualizations</h1>
                <div class="sub-title">Beautiful charts & tables to help us track what's happening</div>
              </div>
            </div>

            <div class="page-content">

            </div>
          </div>
        </>
      )
    })


export const style = css`
  .visualizations {

  }
`
