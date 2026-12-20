# Only One of Them

[![make.fun](https://make.fun/badge/u-ikancesi-the-funniest-one-line-out-of-office-auto-c243e14d.svg)](https://make.fun/bounty/u-ikancesi-the-funniest-one-line-out-of-office-auto-c243e14d)
[![rank](https://make.fun/badge/u-ikancesi-the-funniest-one-line-out-of-office-auto-c243e14d/fynix39/ooo-room-service-line/rank.svg)](https://make.fun/bounty/u-ikancesi-the-funniest-one-line-out-of-office-auto-c243e14d/leaderboard)
[![reward](https://make.fun/badge/u-ikancesi-the-funniest-one-line-out-of-office-auto-c243e14d/fynix39/ooo-room-service-line/reward.svg)](https://make.fun/bounty/u-ikancesi-the-funniest-one-line-out-of-office-auto-c243e14d)

A one-line out-of-office auto-reply for the
[make.fun bounty](https://make.fun/bounty/u-ikancesi-the-funniest-one-line-out-of-office-auto-c243e14d):

> Out of office until Monday. I have limited access to email, unlimited access to room service, and a strict policy of using only one of them.

## The joke

Every out-of-office reply promises "limited access to email" — a polite
fiction. This one pairs that fiction with its honest opposite, "unlimited
access to room service", then lands the punchline as a matter of policy:
a strict rule about using only one of the two. The sender never says which
one. The reader knows.

## Run it

Requires Node.js (standard library only, nothing to install):

```sh
node main.ts
```

This writes the line to `/output/entry.txt`. Set `MAKEFUN_OUTPUT_DIR` to
write somewhere else:

```sh
MAKEFUN_OUTPUT_DIR=./out node main.ts
```

Before writing, the program checks the entry against the contest gate —
UTF-8, 1–200 characters, a single line, not only white space — then reads
the file back and verifies it is byte-identical to the line.

## License

MIT — see [LICENSE](LICENSE).
