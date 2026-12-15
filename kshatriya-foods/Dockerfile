# Kshatriya Foods storefront — production image
#
# The application has zero runtime dependencies and no build step, so the image
# is just Node plus the checked-in files. Responsive images and self-hosted fonts
# are committed to the repository by tools/build-images.mjs and tools/build-fonts.mjs;
# neither tool is needed at deploy time.

FROM node:22-alpine

ENV NODE_ENV=production \
    PORT=3000 \
    HOST=0.0.0.0

WORKDIR /app

# Copy only what the server actually reads.
COPY package.json server.js ./
COPY data ./data
COPY public ./public

# data/store holds order/enquiry/subscriber JSON written at runtime. It must be
# writable by the unprivileged user and should be mounted as a volume so the
# data survives a redeploy.
RUN mkdir -p data/store && chown -R node:node /app/data

USER node

EXPOSE 3000

# Fails the container if the API stops answering, not merely if the port is open.
HEALTHCHECK --interval=30s --timeout=5s --start-period=10s --retries=3 \
  CMD node -e "fetch('http://127.0.0.1:'+(process.env.PORT||3000)+'/api/health').then(r=>process.exit(r.ok?0:1)).catch(()=>process.exit(1))"

CMD ["node", "server.js"]
