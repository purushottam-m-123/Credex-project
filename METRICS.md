# Meterline Metrics

## North Star metric
The North Star is the number of fully completed, saved and publicly viewable cost analyses each month. This measures delivered value rather than passive page visits.

## Input metrics
1. Workload completion rate: users who submit valid workload details divided by users who begin.
2. Report save rate: users who save a report divided by users who reach results.
3. Seven-day repeat analysis rate: unique workspaces that create another analysis within seven days.

## Instrumentation plan
Instrument calculator start, workload validation failure, analysis success/failure, report save success/failure, public report view, LLM parser success/fallback and lead capture success. Never attach email or personal fields to analytics events.

## Direction-changing threshold
A metric is investigated when it moves at least 20 percent from the prior four-week median. High validation failure should trigger form UX review. Low report save rate should trigger report-value and privacy review. Backend analysis failure above 5 percent should trigger integration review.
