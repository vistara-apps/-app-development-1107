    import clsx from 'classnames'

    export default function Button({ variant = 'primary', className, children, ...props }) {
      const base = 'btn'
      const map = {
        primary: 'btn-primary',
        secondary: 'btn-secondary',
        outline: 'btn-outline',
        ghost: 'btn-ghost',
        destructive: 'btn-destructive',
      }
      return (
        <button className={clsx(base, map[variant], className)} {...props}>
          {children}
        </button>
      )
    }