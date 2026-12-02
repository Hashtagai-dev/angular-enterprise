# Upgrade Angular
1. One major at a time: `ng update @angular/core@<next> @angular/cli@<next>`.
2. Run the migrations offered (control flow, standalone, signal inputs, inject).
3. Update third-party libraries; replace unmaintained ones.
4. Full test suite + e2e; check bundle budgets.
