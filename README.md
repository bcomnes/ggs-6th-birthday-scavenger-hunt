# Georgia's 6th Birthday Scavenger Hunt

[![Actions Status](https://github.com/bcomnes/ggs-6th-birthday-scavenger-hunt/workflows/tests/badge.svg)](https://github.com/bcomnes/ggs-6th-birthday-scavenger-hunt/actions)

A jungle-themed scavenger hunt for Georgia's 6th birthday. Four survivor-style clue notes that print out and get hidden at landmarks around the yard.

## Landmarks

The hunt runs in this order:

1. **The Gate to the Jungle** → hidden clue points to the culvert
2. **The Culvert at the Top of the Stairs** → hidden clue points to the shed
3. **The Shed Behind the Shed** → hidden clue points to the dry creek
4. **The End of the Dry Creek** → final clue sends everyone back to basecamp for a surprise

## Development

```
npm install
npm start        # build + watch mode with drafts
```

## Build & Print

```
npm run build
```

Built pages land in `public/`. Open each in a browser and print:

- `public/gate/index.html`
- `public/culvert/index.html`
- `public/shed/index.html`
- `public/creek/index.html`

The `@page` CSS is set for US Letter portrait with 0.6" margins. Print backgrounds must be enabled in the browser print dialog for the parchment colours to show.

## License

MIT
