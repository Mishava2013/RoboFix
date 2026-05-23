-- Demo robot vacuum parts seed for Stage 2.2

insert into public.parts_catalog (id, robot_type, part_type, name, description, compatible_brands, compatible_models, difficulty)
values
  ('00000000-0000-0000-0000-000000000001', 'robot_vacuum', 'filter', 'Replacement Filter', 'Maintains airflow and dust capture performance.', array['DemoVac'], array['DV-100','DV-200'], 'easy'),
  ('00000000-0000-0000-0000-000000000002', 'robot_vacuum', 'side_brush', 'Side Brush Set', 'Improves edge sweeping and corner pickup.', array['DemoVac'], array['DV-100','DV-300'], 'easy'),
  ('00000000-0000-0000-0000-000000000003', 'robot_vacuum', 'main_brush', 'Main Brush', 'Primary brushroll for debris pickup on floors.', array['DemoVac'], array['DV-200','DV-300'], 'medium'),
  ('00000000-0000-0000-0000-000000000004', 'robot_vacuum', 'battery', 'Battery Pack', 'Restores runtime and charging stability.', array['DemoVac'], array['DV-100','DV-200','DV-300'], 'hard'),
  ('00000000-0000-0000-0000-000000000005', 'robot_vacuum', 'wheel', 'Wheel Replacement', 'Fixes reduced traction and mobility errors.', array['DemoVac'], array['DV-200'], 'medium'),
  ('00000000-0000-0000-0000-000000000006', 'robot_vacuum', 'sensor_cleaning_kit', 'Sensor Cleaning Kit', 'Helps clean cliff and wall sensors safely.', array['DemoVac'], array['DV-100','DV-200','DV-300'], 'easy')
on conflict (id) do nothing;

insert into public.supplier_products (id, part_id, supplier_name, supplier_sku, price_cents, currency, in_stock, approved_supplier, purchase_url)
values
  ('10000000-0000-0000-0000-000000000001', '00000000-0000-0000-0000-000000000001', 'RoboParts Demo Supply', 'FILTER-01', 1299, 'USD', true, true, 'https://example.test/filter'),
  ('10000000-0000-0000-0000-000000000002', '00000000-0000-0000-0000-000000000002', 'Vacuum Components Hub', 'SBRUSH-02', 1499, 'USD', true, true, 'https://example.test/side-brush'),
  ('10000000-0000-0000-0000-000000000003', '00000000-0000-0000-0000-000000000003', 'RoboParts Demo Supply', 'MBRUSH-03', 2499, 'USD', true, true, 'https://example.test/main-brush'),
  ('10000000-0000-0000-0000-000000000004', '00000000-0000-0000-0000-000000000004', 'AutoHome Components', 'BATT-04', 5999, 'USD', true, true, 'https://example.test/battery'),
  ('10000000-0000-0000-0000-000000000005', '00000000-0000-0000-0000-000000000005', 'AutoHome Components', 'WHEEL-05', 1999, 'USD', true, true, 'https://example.test/wheel'),
  ('10000000-0000-0000-0000-000000000006', '00000000-0000-0000-0000-000000000006', 'Vacuum Components Hub', 'SENSOR-06', 999, 'USD', true, true, 'https://example.test/sensor-kit')
on conflict (id) do nothing;
