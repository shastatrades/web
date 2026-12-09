import {css} from 'hono/css'


export const olStyle = css`
  ol.styled {
    display: flex;
    flex-direction: column;
    gap: var(--space-lite);
    padding: 0;
    margin: 0 0 var(--space-lite) 0;
    list-style: none;
    counter-reset: position;

    li {
      width: 100%;
      background: #ffffff;
      border: 0.1rem solid #dde2ea;
      border-radius: var(--radius);
      box-shadow: 0 0.1rem 0.2rem rgba(16, 24, 40, 0.05), 0 1.2rem 2.8rem -1.6rem rgba(16, 24, 40, 0.24);
      overflow: hidden;
      transition: border-color 0.15s ease;
      counter-increment: position;
      &:hover {
        border-color: #ccd4e1;
      }
      &.gold {
        border-color: #f0d9a8;

        header {
          background: linear-gradient(180deg, #fffdf8 0%, #fff6e6 100%);
        }
      }

      header {
        display: flex;
        flex-wrap: wrap;
        align-items: flex-start;
        gap: 1rem 1.2rem;
        padding: 1.6rem 2rem;
        background: linear-gradient(180deg, #fcfdff 0%, #f4f7fb 100%);
        border-bottom: 0.1rem solid #dde2ea;

        .count {
          display: flex;
          align-items: center;
          justify-content: center;
          width: 2.6rem;
          height: 2.6rem;
          border-radius: 50%;
          background: #eef5fd;
          color: #123a63;
          font-weight: 700;
          font-variant-numeric: tabular-nums;
          flex: 0 0 auto;
          border: 1px solid #0013272b;
          &::before {
            content: counter(position);
          }
        }

        .main {
          flex: 1 1 20rem;
          min-width: 0;

          .description {
            margin: 0;
            font-size: 1.8rem;
            line-height: 1.3;
            letter-spacing: -0.01rem;
          }

          .meta {
            display: flex;
            flex-wrap: wrap;
            align-items: center;
            gap: 0.6rem 1rem;
            margin: 0.6rem 0 0;
            color: #4d5665;

            .amt {
              font-weight: 700;
              font-variant-numeric: tabular-nums;
              color: #14181f;
            }

            .chip {
              padding: 0.35rem 1rem;
              border: 0.1rem solid #f0d9a8;
              border-radius: 10rem;
              background: #fdf0d8;
              color: #7a4a06;
              font-size: 81%;
              font-weight: 700;
              letter-spacing: 0.08rem;
              text-transform: uppercase;
              white-space: nowrap;
            }
          }
        }

        .actions {
          display: flex;
          gap: 0.6rem;
          margin-left: auto;
          flex: 0 0 auto;

            .btn {
              display: inline-flex;
              align-items: center;
              justify-content: center;
              min-height: 4.4rem;
              padding: 0.8rem 1.4rem;
              font: inherit;
              font-weight: 700;
              line-height: 1;
              border-radius: 0.8rem;
              border: 0.1rem solid transparent;
              cursor: pointer;
              white-space: nowrap;
              transition: var(--fast-transition);
              &:focus-visible {
                outline: 0.3rem solid #0f766e;
                outline-offset: 0.2rem;
              }
              &:hover {
                box-shadow: 0px 10px 9px 1px rgba(0 ,0, 0, 0.33);
                transform: translateY(-0.2rem);
              }
              &:active {
                transform: translateY(0) scale(0.98);
                box-shadow: 0px 9px 3px 0 rgba(0 ,0, 0, 0.33);
              }
              &.edit {
                color: #0b5c56;
                background: var(--accent-soft);
                border-color: #c7e3de;
              }
              &.del {
                color: #b3261e;
                background: #ffffff;
                border-color: #f0c9c6;
              }
            }
        }
      }

      .details {
        display: flex;
        font-size: 90%;
        flex-direction: column;
        padding: 1.6rem 2rem 2rem;

        .row {
          display: flex;
          gap: 1.2rem;
          padding: 0.8rem 0;
          border-bottom: 0.1rem solid #dde2ea;
          &:last-child {
            border-bottom: 0;
            padding-bottom: 0;
          }

          .k {
            flex: 0 0 12rem;
            padding-top: 0.1rem;
            font-weight: 700;
            letter-spacing: 0.04rem;
            text-transform: uppercase;
            color: #6b7484;
          }

          .v {
            flex: 1;
            min-width: 0;
            color: v#14181f;
            overflow-wrap: anywhere;
          }
        }

        @media (max-width: 36rem) {
          .row {
            flex-direction: column;
            gap: 0.2rem;
          }

          .k {
            flex-basis: auto;
          }

          header .actions {
            width: 100%;
            margin-left: 0;
          }
        }
      }
    }
  }
`
