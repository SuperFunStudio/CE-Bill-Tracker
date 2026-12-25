"""The law-page facts block (docs: atlas-law-page-spec v0.2, sections 5-7).

One structured reading per law, written by Sonnet from the stored source text, checked against that text
before any of it is shown. Modules:

- schema.py: the output schema the model must fill, the field limits, the date and relation vocabularies.
- extractor.py: the model call.
- validate.py: the checks (numbers and dates in the source, evidence found, limits, advice words). A
  field that fails is dropped from display and kept on the review list.
- relations.py: matching a cited law ("NFS 2025:2", "Directive 94/62/EC") to a row we hold.
- store.py: reading and writing the bill_facts row, with reviewer overrides on top.
"""
