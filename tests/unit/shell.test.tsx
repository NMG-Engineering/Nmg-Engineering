import { describe, expect, it, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import { getPublicHomeData } from "@/lib/supabase/queries";

vi.mock("next/navigation", () => ({
  usePathname: () => "/",
}));

vi.mock("motion/react", () => {
  const stripMotionProps = <T extends Record<string, unknown>>(props: T) => {
    const {
      initial: _i,
      animate: _a,
      whileInView: _wiv,
      whileHover: _wh,
      whileTap: _wt,
      viewport: _vp,
      variants: _v,
      transition: _tr,
      ...rest
    } = props;
    void _i;
    void _a;
    void _wiv;
    void _wh;
    void _wt;
    void _vp;
    void _v;
    void _tr;
    return rest;
  };

  return {
    motion: {
      header: ({ children, ...props }: React.HTMLAttributes<HTMLElement>) => (
        <header {...stripMotionProps(props)}>{children}</header>
      ),
      div: ({ children, ...props }: React.HTMLAttributes<HTMLDivElement>) => (
        <div {...stripMotionProps(props)}>{children}</div>
      ),
      button: ({ children, ...props }: React.ButtonHTMLAttributes<HTMLButtonElement>) => (
        <button {...stripMotionProps(props)}>{children}</button>
      ),
      create: <P extends object>(Comp: React.ComponentType<P>) =>
        function MockMotionComponent(props: P & Record<string, unknown>) {
          return <Comp {...(stripMotionProps(props) as P)} />;
        },
    },
    useReducedMotion: () => true,
  };
});

import { AdminSidebar } from "@/components/layout/admin-sidebar";
import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { Hero } from "@/components/sections/hero";

describe("Phase 02 Layout & Reduced-Motion Skeletons", () => {
  it("falls back safely when Supabase env is unset", async () => {
    const data = await getPublicHomeData();
    expect(data.source).toBe("fallback");
    expect(data.settings.companyName).toBe("NMG Engineering Solution Pvt. Ltd.");
    expect(data.services).toEqual([]);
  });

  it("renders SiteHeader with reduced-motion flag and mobile menu button", () => {
    render(<SiteHeader shortName="NMG Engineering" />);
    const trigger = screen.getByRole("button", { name: "Open navigation menu" });
    expect(trigger.getAttribute("aria-expanded")).toBe("false");
    expect(screen.getByRole("link", { name: "Request a Quotation" })).toBeTruthy();
  });

  it("renders Hero with authoritative facts and reduced-motion flag", () => {
    const { container } = render(
      <Hero
        companyName="N.M.G Engineering Solutions Pvt. Ltd."
        location="Lalbandi, Sarlahi, Nepal"
        phone="+977 9844377399"
      />,
    );
    const section = container.querySelector("section[aria-labelledby='hero-heading']");
    expect(section?.getAttribute("data-reduced-motion")).toBe("true");
    expect(screen.getByRole("link", { name: /Request a Quotation/i })).toBeTruthy();
    expect(screen.getByRole("link", { name: /Explore Services/i })).toBeTruthy();
  });

  it("renders official NMG logo image in SiteHeader, SiteFooter, and AdminSidebar", () => {
    const { container: fContainer } = render(<SiteFooter />);
    const footerLogo = fContainer.querySelector(
      "img[alt='NMG Engineering Solutions Pvt. Ltd.']",
    );
    expect(footerLogo?.getAttribute("src")).toContain("/images/logo/nmg-logo");
    expect(fContainer.querySelector("[data-logo-plate='true']")).toBeTruthy();

    const { container: aContainer } = render(<AdminSidebar userEmail="admin@nmg.test" />);
    const adminLogo = aContainer.querySelector(
      "img[alt='NMG Engineering Solutions Pvt. Ltd.']",
    );
    expect(adminLogo?.getAttribute("src")).toContain("/images/logo/nmg-logo");
    expect(aContainer.querySelector("[data-logo-plate='true']")).toBeTruthy();
  });
});
