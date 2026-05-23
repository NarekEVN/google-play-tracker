import { format, parseISO } from 'date-fns'

export const formatTimestamp = (iso: string) => format(parseISO(iso), 'MMM d, yyyy · h:mm aa')

export const formatDate = (iso: string) => format(parseISO(iso), 'MMM d, yyyy')

export const formatGroupDate = (iso: string) => format(parseISO(iso), 'EEEE, MMMM d, yyyy')
