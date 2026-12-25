import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { PageIconLight as PageIconLightClassic, PageIconRegular as PageIconRegularClassic, PageIconSolid as PageIconSolidClassic, PageIconThin as PageIconThinClassic } from "../static/classic/p.js";
import { PageIconLight as PageIconLightDuotone, PageIconRegular as PageIconRegularDuotone, PageIconThin as PageIconThinDuotone } from "../static/duotone/p.js";
import { PageIconLight as PageIconLightSharp, PageIconRegular as PageIconRegularSharp, PageIconSolid as PageIconSolidSharp, PageIconThin as PageIconThinSharp } from "../static/sharp/p.js";
import { PageIconLight as PageIconLightSharpDuotone, PageIconRegular as PageIconRegularSharpDuotone, PageIconThin as PageIconThinSharpDuotone } from "../static/sharp-duotone/p.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": PageIconLightClassic,
    "regular": PageIconRegularClassic,
    "solid": PageIconSolidClassic,
    "thin": PageIconThinClassic,
  },
  "duotone": {
    "light": PageIconLightDuotone,
    "regular": PageIconRegularDuotone,
    "thin": PageIconThinDuotone,
  },
  "sharp": {
    "light": PageIconLightSharp,
    "regular": PageIconRegularSharp,
    "solid": PageIconSolidSharp,
    "thin": PageIconThinSharp,
  },
  "sharp-duotone": {
    "light": PageIconLightSharpDuotone,
    "regular": PageIconRegularSharpDuotone,
    "thin": PageIconThinSharpDuotone,
  },
};

export const PageIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
  ({ iconStyle = "classic", variant, ...props }, ref) => {
    const requestedStyle = Object.prototype.hasOwnProperty.call(sources, iconStyle)
      ? sources[iconStyle]
      : undefined;
    const selectedStyle = requestedStyle ?? sources["classic"];
    if (!selectedStyle) return null;
    const Icon = variant && Object.prototype.hasOwnProperty.call(selectedStyle, variant)
      ? selectedStyle[variant]
      : selectedStyle.regular
        ?? selectedStyle.default
        ?? Object.values(selectedStyle)[0];
    return Icon ? <Icon {...props} ref={ref} /> : null;
  },
);
