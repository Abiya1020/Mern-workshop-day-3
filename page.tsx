interface PageProps{
    params: Promise<{id:string}>;
}


const page = async({params}:PageProps) => {
    const {id}=await params;
  return (
    <div className="flex items-center justify-center h-80">
      <h1 className="text-4xl font-bold text-center">User ID: {id}</h1>
    </div>
  )
}

export default page
