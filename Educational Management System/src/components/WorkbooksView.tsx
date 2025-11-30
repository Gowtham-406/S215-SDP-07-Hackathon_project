export default function WorkbooksView() {
  return (
    <div className="p-6">
      <h2 className="text-3xl font-bold mb-4">Workbooks</h2>

      <p className="text-muted-foreground mb-6">
        Your workbook assignments and progress appear here.
      </p>

      <div className="space-y-4">

        <div className="p-4 border rounded-lg bg-white shadow">
          <h3 className="font-semibold">Mathematics Workbook</h3>
          <p>12 chapters · Progress: 65%</p>
        </div>

        <div className="p-4 border rounded-lg bg-white shadow">
          <h3 className="font-semibold">Chemistry Workbook</h3>
          <p>6 chapters · Progress: 40%</p>
        </div>

        <div className="p-4 border rounded-lg bg-white shadow">
          <h3 className="font-semibold">Computer Science Workbook</h3>
          <p>10 chapters · Progress: 80%</p>
        </div>

      </div>
    </div>
  );
}
