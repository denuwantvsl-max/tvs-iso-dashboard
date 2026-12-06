/*
 * Evidence checklist for the TVS ISO Dashboard: ONE list that drives the readiness ring and bars (Overview),
 * the clause map (Clause page), the "needs attention" cards, the compliance timeline and the search box.
 * To update: change a status here ('ok' = on file, 'pending' = something to do, 'missing' = not on file),
 * add an item, or move a date. Every page picks it up; nothing else needs editing.
 * Links: d('<Drive file id>'), f('<Drive folder id>'), or a page name like 'mrm.html'.
 */
(function () {
  function d(id) { return 'https://drive.google.com/file/d/' + id + '/view'; }
  function f(id) { return 'https://drive.google.com/drive/folders/' + id; }

  window.ISO_EVIDENCE = {
    audit: { name: 'Surveillance 2', date: '2026-12-21', body: 'Bureau Veritas' },

    // ISO 9001:2015 clauses. checks = what the auditor looks for. na = excluded from the scope.
    clauses: [
      { id: '4.1', group: 4, title: 'Understanding the organization and its context', checks: 'Internal and external issues are identified and reviewed.' },
      { id: '4.2', group: 4, title: 'Needs and expectations of interested parties', checks: 'Interested parties, their requirements (including legal ones) and how they are monitored.' },
      { id: '4.3', group: 4, title: 'Scope of the QMS', checks: 'Scope statement, sites, and justified exclusions.' },
      { id: '4.4', group: 4, title: 'QMS and its processes', checks: 'Process map / flows with inputs, outputs, owners and measures.' },
      { id: '5.1', group: 5, title: 'Leadership and commitment', checks: 'Top management takes part: management review, resources, quality team.' },
      { id: '5.2', group: 5, title: 'Quality policy', checks: 'Signed policy, communicated and understood by staff.' },
      { id: '5.3', group: 5, title: 'Roles, responsibilities and authorities', checks: 'Organization chart, job descriptions, named teams.' },
      { id: '6.1', group: 6, title: 'Actions to address risks and opportunities', checks: 'Risk and opportunity register with actions and review.' },
      { id: '6.2', group: 6, title: 'Quality objectives and planning to achieve them', checks: 'Measurable objectives per function, monitored, with results.' },
      { id: '6.3', group: 6, title: 'Planning of changes', checks: 'Changes to the QMS are planned and controlled.' },
      { id: '7.1.3', group: 7, title: 'Infrastructure', checks: 'Buildings, equipment and utilities are maintained and certified.' },
      { id: '7.1.4', group: 7, title: 'Environment for the operation of processes', checks: 'Workplace conditions (noise, light, air, heat) measured and acted on.' },
      { id: '7.1.5', group: 7, title: 'Monitoring and measuring resources', checks: 'Instruments calibrated, identified, records on file.' },
      { id: '7.2', group: 7, title: 'Competence', checks: 'Required competence, training records, skill matrix, effectiveness.' },
      { id: '7.3', group: 7, title: 'Awareness', checks: 'Staff know the policy, objectives and their contribution.' },
      { id: '7.4', group: 7, title: 'Communication', checks: 'What, when, with whom and how the QMS communicates.' },
      { id: '7.5', group: 7, title: 'Documented information', checks: 'Master lists, document control, obsolete documents.' },
      { id: '8.1', group: 8, title: 'Operational planning and control', checks: 'Processes planned with criteria; emergency arrangements.' },
      { id: '8.2', group: 8, title: 'Requirements for products and services', checks: 'Customer requirements reviewed before commitment.' },
      { id: '8.3', group: 8, title: 'Design and development', checks: 'Excluded: TVS Lanka assembles, it does not design.', na: true },
      { id: '8.4', group: 8, title: 'Control of externally provided processes, products and services', checks: 'Supplier selection criteria, evaluations, approved list, action on poor performers.' },
      { id: '8.5', group: 8, title: 'Production and service provision', checks: 'Controlled production, validation, identification, preservation.' },
      { id: '8.6', group: 8, title: 'Release of products and services', checks: 'Inspection before delivery, release records.' },
      { id: '8.7', group: 8, title: 'Control of nonconforming outputs', checks: 'Nonconforming items identified, handled and recorded.' },
      { id: '9.1', group: 9, title: 'Monitoring, measurement, analysis and evaluation', checks: 'Customer satisfaction, monitoring results, analysis.' },
      { id: '9.2', group: 9, title: 'Internal audit', checks: 'Audit programme, auditors, reports and follow-up.' },
      { id: '9.3', group: 9, title: 'Management review', checks: 'Yearly review with all required inputs and outputs, minutes.' },
      { id: '10.1', group: 10, title: 'Improvement — general', checks: 'Opportunities for improvement are acted on.' },
      { id: '10.2', group: 10, title: 'Nonconformity and corrective action', checks: 'Root cause, corrective action, effectiveness, records.' },
      { id: '10.3', group: 10, title: 'Continual improvement', checks: 'Evidence the QMS keeps getting better.' }
    ],
    groups: { 4: 'Context', 5: 'Leadership', 6: 'Planning', 7: 'Support', 8: 'Operation', 9: 'Evaluation', 10: 'Improvement' },

    // Evidence items. type: pdf, word, excel, folder, page.
    items: [
      { c: '4.1', t: 'Context Analysis 2025', type: 'excel', s: 'ok', u: d('158p35kRUDMBhNqPJfUP4yluaBwSOif3e') },
      { c: '4.1', t: 'Context Analysis 2024', type: 'excel', s: 'ok', u: d('17qB6j29sBdsFJqpbF541ID7kI2Ce7k64') },
      { c: '4.2', t: 'Communication Needs & Expectations of Interested Parties', type: 'word', s: 'ok', u: d('1XPWl0F-r7IlYoPtGzkuLUsgWsf-4sntY') },
      { c: '4.2', t: 'Statutory certificates — registration, EPL, fire cover', type: 'page', s: 'ok', u: 'statutory-certificates.html' },
      { c: '4.3', t: 'Scope: Assembling of Motorcycles · exclusions 8.3 and 8.5.1(f)', type: 'page', s: 'ok', u: 'audit-history.html' },
      { c: '4.4', t: 'Process Flow Diagrams', type: 'folder', s: 'ok', u: f('1luRagv-RJaoEJxze8XBiocum5wIBEUXh') },
      { c: '4.4', t: 'TVS Quality Manual (QMS-M-01 to 10)', type: 'folder', s: 'ok', u: f('1ycVgjO-4bqDtMIaziwQ9W1bWLx3c2zPO') },
      { c: '5.1', t: 'Quality Team — Oct 2025', type: 'word', s: 'ok', u: d('1xPIEK1KvFkZAS9mT9oel4C3r-D1p8Ea4') },
      { c: '5.1', t: 'Yearly management review with Halcyon', type: 'page', s: 'ok', u: 'mrm.html' },
      { c: '5.2', t: 'Quality Policy (TVS/QMS/P, effective 10-Jan-2024)', type: 'word', s: 'ok', u: d('17SJJCl2W-TOWOmJCKvzAc5RKE8T-NM1k'), n: 'In Quality Manual section 5 (QMS-M-05)' },
      { c: '5.3', t: 'Organizational Chart — completed 25-09-2025', type: 'excel', s: 'ok', u: d('1Z4ZvhBjO9AkJ0OwzRU0-cP6A3Ijiga1p') },
      { c: '5.3', t: 'Fire Team · First Aid Team · Internal Audit Team', type: 'folder', s: 'ok', u: f('1fkMLLqU4oxS03YNGKWOs8QXrbMI3BDEg') },
      { c: '5.3', t: 'Job descriptions', type: 'folder', s: 'pending', u: f('10sDRH-udbHnSCfLwuIW7l-ufHJapAhs4'), n: 'Drive folder is marked “to be updated”' },
      { c: '6.1', t: 'Risk and opportunity register — Context Analysis 2025 (TVS/QMS/CA/01)', type: 'excel', s: 'ok', u: d('158p35kRUDMBhNqPJfUP4yluaBwSOif3e'), n: 'Probability × impact scoring with mitigation plans' },
      { c: '6.1', t: 'Quality Manual section 6 — risks, objectives, changes (QMS-M-06)', type: 'word', s: 'ok', u: d('1yVew1lD_xYQsLsPjlF0mzzbchKlOC0TC') },
      { c: '6.2', t: 'Objective Monitoring Table (TVS/QMS/OMT/01)', type: 'word', s: 'ok', u: d('1kGSzIR2I3orB7wwVUhH24scyGJynjUx2') },
      { c: '6.2', t: 'HR objective — OLD (recruitment within 14 days)', type: 'pdf', s: 'ok', u: d('1_7Cxa_Q1iNTWOSVzlrBA73dtrDmlTVGK') },
      { c: '6.2', t: 'Data supporting the old objective — Recruitment monitoring KPI sheet', type: 'excel', s: 'ok', u: d('1_GYWKjsOtmH31MNwnuOjEYmck-09HY-4') },
      { c: '6.2', t: 'HR objective — NEW (with SPARK skill check)', type: 'pdf', s: 'ok', u: d('1bcsm2dcA6FZ0HQicxAHflGhbRgHKHs1k') },
      { c: '6.2', t: 'Quality objective — OLD (direct pass 90% to 92%)', type: 'pdf', s: 'ok', u: d('1UBknpAEJatREBAG1H5LqnAYXsOGXI4VC') },
      { c: '6.2', t: 'Data supporting the old objective — Direct pass monitoring sheet', type: 'excel', s: 'ok', u: d('1dYWRObt0DnfnCVRxzWdKBrQYrOFADe_T') },
      { c: '6.2', t: 'Quality objective — NEW (95% direct pass, daily defects)', type: 'pdf', s: 'ok', u: d('1_5NwCcANnncyCJfIMkE7kq3D4MfglDH0') },
      { c: '6.2', t: 'Stores objective — OLD (unloading verification and GRN time)', type: 'pdf', s: 'ok', u: d('1dYg6wnBPDKbZsklFAxeaN8n7iI4BQlsq') },
      { c: '6.2', t: 'Data supporting the old objective — Unloading platform and records', type: 'excel', s: 'ok', u: d('1qJbeSwnA2qE3rTXC6bfRwANK3qIXpfAj') },
      { c: '6.2', t: 'Proof — Unloading platform quotation, Jayanath Engineering (15-Jun-2026)', type: 'pdf', s: 'ok', u: d('1UkzM2nbzKuF4uIB-gl4u3qmGciGLCqDQ') },
      { c: '6.2', t: 'Proof — Unloading platform invoice, work completed (01-Sep-2026)', type: 'word', s: 'ok', u: d('1jw63jr204vu3pBdbLIs5j9EzPSX4KWuQ') },
      { c: '6.2', t: 'Stores objective — NEW (chassis verification of every bike)', type: 'pdf', s: 'ok', u: d('1vqoCrhl3PNhK79LWAJzJ0NquxJJPsSx_') },
      { c: '6.2', t: 'Stores action plan — TVS Chassis Verify', type: 'pdf', s: 'ok', u: d('16uwFZhYRUllD7i9PBd-3cnbC31H3ws0C') },
      { c: '6.2', t: 'Delivery objective — OLD (on-time delivery within 72 hours)', type: 'pdf', s: 'ok', u: d('16Zh-Xw0wn2dn5XVrRGLeLRleWaytbatz') },
      { c: '6.2', t: 'Data supporting the old objective — Delivery Monitoring Sheet (on-time %)', type: 'excel', s: 'ok', u: d('1mjhNomHAmG4PZLd55PFI2qaF8gPqvC9Y') },
      { c: '6.2', t: 'Delivery objective — NEW (delivery plan 95% on dashboard)', type: 'pdf', s: 'ok', u: d('1jRcyBSIyXI4xGjUKGxuqkwsWmTIeqya9') },
      { c: '6.2', t: 'Department management programmes', type: 'folder', s: 'ok', u: f('14UTt4FuuHmRq6-revc1lkUyzPXXHgLym') },
      { c: '6.2', t: 'Department objectives 2026–27 + 2026 results', type: 'page', s: 'pending', u: 'department-objectives.html', n: 'Draft waiting for MR approval' },
      { c: '6.3', t: 'How changes are planned — Quality Manual 6.3 (QMS-M-06)', type: 'word', s: 'ok', u: d('1yVew1lD_xYQsLsPjlF0mzzbchKlOC0TC'), n: 'Changes are decided and recorded in the MRM' },
      { c: '6.3', t: 'Example: scrap area moved away from petrol filling (NCR 05, 15-Mar-2026)', type: 'pdf', s: 'ok', u: d('1pIldSV7q_1GRejfsFnhKQawWCUp7qHGU') },
      { c: '7.1.3', t: 'Infrastructure and Maintenance Logs', type: 'folder', s: 'ok', u: f('1I0hLppyosx8BK8AQHD6mQE-q6Jpv_xbI') },
      { c: '7.1.3', t: 'Factory Engineer certificates — 33 items', type: 'page', s: 'ok', u: 'factory-engineer-certifications.html' },
      { c: '7.1.4', t: 'IOSH Environmental Monitoring 2026–27', type: 'pdf', s: 'ok', u: d('1RRkN81pA2qK777-aedpPZotFsHlSSW79') },
      { c: '7.1.4', t: 'Action plan on IOSH findings (noise, lighting, VOC)', type: 'pdf', s: 'pending', u: 'statutory-certificates.html', n: 'Recommended by IOSH — not done yet' },
      { c: '7.1.5', t: 'Calibration records — Oct 2025 cycle', type: 'pdf', s: 'ok', u: d('1eOan3NHLULggtLiDqhx7tCYb-Y8RF_fA') },
      { c: '7.1.5', t: 'ICSC 2026 calibration records', type: 'pdf', s: 'pending', u: 'calibration.html', n: 'Issued after payment' },
      { c: '7.1.5', t: '2 fire pump pressure gauges', type: 'pdf', s: 'pending', u: 'calibration.html', n: 'Still to be calibrated' },
      { c: '7.2', t: 'Training Records 2024 (+ 2025/26 additions)', type: 'folder', s: 'ok', u: f('1o85DY-O9G3BopufeX3KO6NFUf5kD_3pM') },
      { c: '7.2', t: 'Skill Matrix V1', type: 'excel', s: 'ok', u: d('1KkXeQdJeaWGVJ233Y-GQXJShQ34rJqt4') },
      { c: '7.2', t: 'Competency Matrix of the Organization', type: 'excel', s: 'ok', u: d('1gM0V-7HBMy2r1Xx6j55eZWhoZyX-jc65') },
      { c: '7.2', t: 'Occupational First Aid Training Certificate', type: 'pdf', s: 'ok', u: d('1kXmvP11X8l3Vb1joyuWrcOHzAlylnnkn') },
      { c: '7.2', t: 'Vision Testing Evidence Bundle', type: 'folder', s: 'ok', u: f('18YCsvP_C71_CZSvGSngDezvluynfjbqG') },
      { c: '7.3', t: 'How awareness is given — Quality Manual 7.3 (QMS-M-07)', type: 'word', s: 'ok', u: d('1-wmrd3jVF5JCvFzLgVTh_jWZmmGsCHpS') },
      { c: '7.3', t: 'ISO 9001 awareness test paper (TVS/QMS/TR/01)', type: 'word', s: 'ok', u: d('1w9sSQF69VG7P5r8EwmjAdGysJ_4hUM47'), n: 'Blank template' },
      { c: '7.3', t: 'Completed awareness tests or attendance sheets', type: 'pdf', s: 'pending', n: 'None found in Drive — run a short session and keep the sheets' },
      { c: '7.4', t: 'Communication Plans', type: 'folder', s: 'ok', u: f('1NwQBUjqwU7cZHmzf6PjswG1sbTur6Vuc') },
      { c: '7.5', t: 'Master List of Internal Documents', type: 'word', s: 'ok', u: d('1QORsfPYOboBc8fcpq0zdUe-agVtZtQ-K') },
      { c: '7.5', t: 'Master List of Records', type: 'word', s: 'ok', u: d('1Fx4NTcadq2hcvzc9TS76xoW9L9WHc7Os') },
      { c: '7.5', t: 'Obsolete Document Register', type: 'word', s: 'ok', u: d('1GpU05K0PKNpuYmXEEtFBn5qp346rRZZW') },
      { c: '8.1', t: 'Process flow — Production Assembling', type: 'excel', s: 'ok', u: d('18HJ6emigAbmfcei_408nMOvdsQQ59sEI') },
      { c: '8.1', t: 'Emergency Response Protocol', type: 'pdf', s: 'ok', u: d('1sDLvJATRruVziN9kBZ7yuSlOBHseyutA') },
      { c: '8.1', t: 'Fire Risk Assessment Report', type: 'pdf', s: 'ok', u: d('1uWcJZ_pPQNRjr7XCS1FS6GqAFdQmL68I') },
      { c: '8.2', t: 'Process flow — Sales and Marketing', type: 'excel', s: 'ok', u: d('1Yr9jaEZJ7ICfag57udESxxJCQZjpIh9k') },
      { c: '8.4', t: 'Supplier Evaluation 2026 — Consumable (14)', type: 'excel', s: 'ok', u: d('17kXPO-XCCCKz1W_KnCHzncoIthJuBZvV') },
      { c: '8.4', t: 'Supplier Evaluation 2026 — DVA (4)', type: 'excel', s: 'ok', u: d('1V_Jg6PI_aFcHoDqeCGzQz_ZyhW6hz-j9') },
      { c: '8.4', t: 'Service Provider Selection Criteria', type: 'word', s: 'ok', u: d('1oh3Y7IOqZy5hGtVlaWGXVNOOEj5i1geD') },
      { c: '8.4', t: 'Approved Service Provider List', type: 'word', s: 'ok', u: d('1JnRb6G32HJXd7QIi95qXcNf6OcI6wf7V') },
      { c: '8.4', t: 'Process flow — Procurement', type: 'excel', s: 'ok', u: d('1E4o6BybrS33HPc9k1N_qWS0EwIZsRpit') },
      { c: '8.4', t: '5 fixes in the evaluation files', type: 'excel', s: 'pending', u: 'clauses.html#sup', n: 'Shantha — before SA2' },
      { c: '8.5', t: 'Lifting Process Validation Report', type: 'pdf', s: 'ok', u: d('1wOAoN60SDn7TSV8uJ_7RRAkZOcQs-bpL') },
      { c: '8.5', t: 'SKD Operation — Process Flow Diagrams', type: 'folder', s: 'ok', u: f('1LgRcWTdkYQ36OUKsYPQUWeuTOIDMayyS') },
      { c: '8.5', t: 'Process flow — SKD Stores Operation', type: 'excel', s: 'ok', u: d('1_NT9xq7NL4TYpD297bSiWq1VA-UBaDGb') },
      { c: '8.5', t: 'NCR 01 — bird contamination closure (8.5.4)', type: 'folder', s: 'ok', u: f('1ZyeKkJC7ihETh_dq5sBv5_cMttgJIxLs') },
      { c: '8.5', t: 'Waste Receipt', type: 'pdf', s: 'ok', u: d('1VLqX0jojeCV24voruCHi8U9l8a_qbKWj') },
      { c: '8.6', t: 'Process flow — Quality Control', type: 'excel', s: 'ok', u: d('1qtpv0Y-gW60ZaI3Kx7_aOQY_3FNLd1lh') },
      { c: '8.6', t: 'Process flow — Delivery', type: 'excel', s: 'ok', u: d('1Moj3RonTYM93AHapXGEuDvS-ImIhwdxy') },
      { c: '8.6', t: 'NCR 02 — delivery inspection job card', type: 'pdf', s: 'ok', u: d('1gfJCtVu-SK6QqWShZ4m0JJFNoN59fIp8') },
      { c: '8.7', t: 'NCR 04 — engine rework standardization', type: 'pdf', s: 'ok', u: d('1VNNmlzrqt58w82ItTmxFLQF5yhDy8iWF') },
      { c: '8.7', t: 'Non Conformance Register', type: 'folder', s: 'ok', u: f('1yBJCOtmlaqvDDILQz9YiGgOb9Q_3NakP') },
      { c: '9.1', t: 'Customer Feedback Surveys', type: 'folder', s: 'ok', u: f('17M84TvV8skeGxZ2KIIUbArM4MfpTFWnr') },
      { c: '9.1', t: 'Customer satisfaction results 2026', type: 'excel', s: 'pending', n: 'Sales — 2026 results needed' },
      { c: '9.1', t: 'IOSH monitoring reports 2026–27', type: 'folder', s: 'ok', u: f('11nrMjZrT08Vqk8z-GlYy4EL38FtPn5cF') },
      { c: '9.2', t: 'Internal Audit Team — Oct 2025', type: 'word', s: 'ok', u: d('1UxX_7eIfyhpk9m-BjdHl8bP1s1aK7ylq') },
      { c: '9.2', t: 'IB Joint (internal) Audit 2026 — NCR 03–06 closures', type: 'folder', s: 'ok', u: f('1Sq2XmlA0Uqk6gAFDL6BKU5pD5McXBdky') },
      { c: '9.3', t: 'MRM 2024 — agenda and minutes', type: 'word', s: 'ok', u: d('1slXu0jz29H0ldtTXEiYoS25-ZGWfXBtz') },
      { c: '9.3', t: 'MRM 2025 — agenda and minutes', type: 'word', s: 'ok', u: d('10ne2JoGM7Fam8HpzurlJlPhq9AZg7kQY') },
      { c: '9.3', t: 'MRM 2026 (13-Oct-2026) — minutes', type: 'word', s: 'pending', u: 'mrm.html', n: 'To be drafted with Halcyon and uploaded' },
      { c: '10.1', t: 'Sri Lanka MSI Action Closure — all points closed', type: 'pdf', s: 'ok', u: d('1uv_p8wBw6MtBkpVPQ0wBJHSq2GV9XaME') },
      { c: '10.2', t: 'NCR register — 7 NCRs, all closed', type: 'page', s: 'ok', u: 'ncr-register.html' },
      { c: '10.2', t: 'Corrective Action Report & Evidence', type: 'folder', s: 'ok', u: f('1nq7LkVDhAlJTqsPqGEddVaicQluwNcwt') },
      { c: '10.3', t: 'Digital and AI systems supporting the QMS', type: 'page', s: 'ok', u: 'department-objectives.html' }
    ],

    // Open work before the audit (Overview cards). due: ISO date or text.
    actions: [
      { t: 'Upload the 13-Oct-2026 MRM agenda + minutes (Halcyon)', c: '9.3', o: 'Denuwan', due: '2026-12-15', s: 'Minutes to upload', u: 'mrm.html' },
      { t: 'Act on IOSH 2026–27 findings: hearing protection, line lighting, petrol-filling ventilation', c: '7.1.4', o: 'Plant Operations', due: '2026-12-15', s: 'Action plan needed', u: 'statutory-certificates.html' },
      { t: 'Calibrate 2 pressure gauges at the fire pump house', c: '7.1.5', o: 'Hirushan', s: 'Open', u: 'calibration.html' },
      { t: 'Collect ICSC calibration records (on payment)', c: '7.1.5', o: 'Kasun', s: 'Awaiting payment', u: 'calibration.html' },
      { t: 'Department objectives 2026–27 — approve draft', c: '6.2', o: 'MR', s: 'Draft ready', u: 'department-objectives.html' },
      { t: 'Supplier evaluation files — 5 fixes', c: '8.4', o: 'Shantha', s: 'Fix list', u: 'clauses.html#sup' },
      { t: 'Customer satisfaction results 2026', c: '9.1', o: 'Sales', s: 'Results needed', u: 'clauses.html#c-9.1' },
      { t: 'Quality policy awareness session — keep test papers and attendance', c: '7.3', o: 'HR / MR', s: 'No records', u: 'clauses.html#c-7.3' }
    ],

    // Certificates and reports with a validity period (timeline + "next to expire").
    expiries: [
      { t: 'EPL — Environmental Protection Licence', by: 'Central Environmental Authority · B21590', from: '2026-03-23', to: '2027-03-22', u: d('1gO0TjTQUcxuXO3s1svAhrYFZZiTxw1YX'), note: 'apply for renewal a month before' },
      { t: 'Annual Fire Cover', by: 'Horana Urban Council', from: '2026-03-27', to: '2027-03-26', u: d('1Soa50sYMuWuknDpWk6h8J7YLBNwhi-wK') },
      { t: 'Certificate of Registration', by: 'Factory Ordinance', to: '2027-04-28', u: d('1qPyEvF1rgUZ2FB5UZ6ATyM6Mibz9MvU-') },
      { t: 'Factory Engineer — 22 items', by: 'Pressure, forklifts, pumps, generator, lifts, machines', to: '2027-06-27', u: 'factory-engineer-certifications.html' },
      { t: 'Factory Engineer — 11 items', by: 'Hoists and lifting platforms', to: '2027-08-08', u: 'factory-engineer-certifications.html' },
      { t: 'IOSH Environmental Monitoring', by: 'Dust · heat · lighting · noise · air', from: '2026-10-14', to: '2027-10-13', u: d('1RRkN81pA2qK777-aedpPZotFsHlSSW79') },
      { t: 'IOSH Generator Flue Gas', by: '250 kVA diesel generator', from: '2026-10-14', to: '2027-10-13', u: d('1m7LLUaShSPr5zbWrjqXYoS0u8StQH9oG') },
      { t: 'Calibration — ICSC 2026 cycle', by: 'Records issued on payment', from: '2026-10-01', pending: 'records pending', u: 'calibration.html' }
    ],

    // IOSH 2026-27 results against the limit (Statutory page). kind 'max' = must stay below, 'min' = must reach.
    iosh: [
      { t: 'Workplace noise (highest)', v: 99, lim: 85, max: 110, unit: 'dBA', kind: 'max', n: 'Main line RH/LH-7 · limit for an 8-hour day' },
      { t: 'Lighting — main assembly line (best spot)', v: 238, lim: 500, max: 800, unit: 'lux', kind: 'min', n: 'Assembly lines need 500–750 lux' },
      { t: 'Indoor air — VOC at petrol filling', v: 59, lim: 0, max: 80, unit: 'ppm', kind: 'flag', n: 'IOSH: improve ventilation' },
      { t: 'Respirable dust (highest)', v: 0.381, lim: 3, max: 3.6, unit: 'mg/m³', kind: 'max', n: 'Rework area' },
      { t: 'Generator NOx', v: 147.5, lim: 500, max: 600, unit: 'mg/Nm³', kind: 'max', n: 'Mean of 2 tests' },
      { t: 'Generator CO', v: 203.5, lim: 900, max: 1100, unit: 'mg/Nm³', kind: 'max', n: 'Mean of 2 tests' },
      { t: 'Generator smoke opacity', v: 2, lim: 10, max: 15, unit: '%', kind: 'max', n: 'Standby generator limit' },
      { t: 'Boundary noise, day (highest)', v: 63, lim: 70, max: 80, unit: 'dB(A)', kind: 'max', n: 'Industrial area day limit' }
    ],

    // NCR story for the timeline on the NCR page.
    ncrEvents: [
      { d: '2024-11-25', t: 'Vision testing NCR', s: 'closed', k: 'ok' },
      { d: '2025-09-26', t: 'NCR 01 bird contamination', s: 'raised', k: 'raised' },
      { d: '2025-10-13', t: 'Surveillance 1', s: 'Bureau Veritas', k: 'audit' },
      { d: '2026-03-20', t: 'NCR 01', s: 'closed', k: 'ok' },
      { d: '2026-04-25', t: 'NCR 03–06 (IB audit)', s: 'all 4 closed 20–30 Apr', k: 'ok' },
      { d: '2026-07-10', t: 'NCR 02 delivery job card', s: 'closed', k: 'ok' },
      { d: '2026-12-21', t: 'Surveillance 2', s: 'Bureau Veritas', k: 'audit' }
    ]
  };
})();
