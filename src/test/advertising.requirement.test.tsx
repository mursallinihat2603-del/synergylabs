import {cleanup, render, screen} from '@testing-library/react';
import {createMemoryHistory, createRootRoute, createRouter, RouterProvider} from '@tanstack/react-router';
import {afterEach, describe, expect, it} from 'vitest';
import {AdvertisePage} from '@/components/AdvertisePage';

afterEach(cleanup);

function renderOffer() {
 const root=createRootRoute({staticData:{sitemap:false},component:AdvertisePage});
 const router=createRouter({routeTree:root,history:createMemoryHistory({initialEntries:['/']} )});
 render(<RouterProvider router={router}/>);
}

describe('App owners can view the €4.99 advertising offer',()=>{
 it('An app owner sees the one-time €4.99 price and the advertising page link',async()=>{
  renderOffer();
  expect(await screen.findByRole('heading',{name:'Launch an ad for your app'})).toBeVisible();
  expect(screen.getByText('€4.99')).toBeVisible();
  expect(screen.getByText('One-time payment')).toBeVisible();
  expect(screen.getByText('30 days of advertising')).toBeVisible();
  expect(screen.getByRole('link',{name:'Advertise'})).toHaveAttribute('href','/advertise');
 });
 it('An app owner sees that payment and publication are not available before checkout is ready',async()=>{
  renderOffer();
  expect(await screen.findByRole('button',{name:'Pay €4.99'})).toBeDisabled();
  expect(screen.getByRole('status')).toHaveTextContent('Payments are not open yet');
  expect(screen.getByLabelText('App name')).toBeDisabled();
  expect(screen.getByRole('button',{name:'Publish advertisement'})).toBeDisabled();
 });
});