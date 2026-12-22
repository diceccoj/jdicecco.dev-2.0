"use client";


// useParams is a client-only feature, so all logic for getting page information occurs here
// and then the object is passed to server component in SubPage.tsx

import {  pageInfo } from '@/data/component-data/page-info';
import { useParams } from 'next/navigation'
import { Suspense, useEffect } from 'react'
import SubPage from './SubPage';



const ParamWrapperBody = () => {

  // get the Page object
  const {subpage} = useParams();
  const pageKey = (subpage as string) ?? "";
  const page = pageInfo[pageKey] ?? null;

  useEffect(() => console.log(page), [])

  return (
    (page)
    ? <SubPage page={page} />
    : (  // if the subpage param isn't a key in pageInfo, direct to this page
      <>
        <h1>Page Not Found</h1>
        <h2>Please return to homepage</h2>
      </>
    )
  );
}


// wrap in a suspense to prevent errors while server awaits for params
const ParamWrapper = () => {

  return (
    <Suspense fallback={<h1>Loading...</h1>}>
      <ParamWrapperBody />
    </Suspense>
  );
}

export default ParamWrapper