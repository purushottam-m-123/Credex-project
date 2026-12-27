# Meterline Unit Economics

## Status
No customer data or live pricing is available. The assumptions below are placeholders for a future model, not observed revenue or margin.

## Example product assumptions
- Free analyses per month: 100
- Paid team reports per month: 20
- Illustrative paid plan: $49/month
- Monthly recurring revenue: 20 x $49 = $980
- Infrastructure cost: unknown
- AI parsing cost: server-capped at $5/day

## Contribution margin

Contribution margin cannot be calculated honestly until infrastructure, support and payment costs are measured. The rough formula is:

`Contribution margin = gross revenue - hosting - database - email - optional LLM parsing - support cost`

For the hypothetical $980 example, even $300 of measured variable cost would leave $680 before fixed engineering, sales and tax obligations. This is an illustration only.

## Pricing lever

The report can be free while monitoring and team workflows remain paid. Alternatively, users may pay for scheduled reports and persistent budgets. Neither plan is launched until the reporting workflow is validated.

## Cost controls

The server should enforce the $5/day LLM spend cap, cache repeated prompt analysis where permissible, avoid paid parsing for short or invalid requests and calculate money deterministically without an LLM.

## Breakeven

Breakeven requires observed fixed cost, variable cost per active team and churn. For example, if fixed monthly cost were $1,000 and contribution per paid account were $30, theoretical breakeven would be 34 accounts, but this is not a forecast because the actual plan and cost data do not exist.
