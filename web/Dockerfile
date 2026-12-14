FROM node:22-alpine AS build
WORKDIR /app
COPY package.json package-lock.json ./
RUN npm ci
COPY . .
# NEXT_PUBLIC_* werden beim Build eingebacken, nicht zur Laufzeit gelesen.
ARG NEXT_PUBLIC_SITE_URL=https://bookstate.muhrindustries.com
ARG NEXT_PUBLIC_WAITLIST_EMAIL=support@muhrindustries.com
ENV NEXT_PUBLIC_SITE_URL=$NEXT_PUBLIC_SITE_URL \
    NEXT_PUBLIC_WAITLIST_EMAIL=$NEXT_PUBLIC_WAITLIST_EMAIL
RUN npm run build

FROM node:22-alpine
ENV NODE_ENV=production
WORKDIR /app
RUN addgroup -S bookstate && adduser -S bookstate -G bookstate
COPY --from=build /app/package.json /app/package-lock.json ./
COPY --from=build /app/node_modules ./node_modules
COPY --from=build /app/.next ./.next
COPY --from=build /app/public ./public
COPY --from=build /app/next.config.ts ./next.config.ts
USER bookstate
EXPOSE 3001
CMD ["npm", "run", "start"]
