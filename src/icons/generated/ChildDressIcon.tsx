import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { ChildDressIconLight as ChildDressIconLightClassic, ChildDressIconRegular as ChildDressIconRegularClassic, ChildDressIconSolid as ChildDressIconSolidClassic, ChildDressIconThin as ChildDressIconThinClassic } from "../static/classic/c.js";
import { ChildDressIconDefault as ChildDressIconDefaultDuotone, ChildDressIconLight as ChildDressIconLightDuotone, ChildDressIconRegular as ChildDressIconRegularDuotone, ChildDressIconThin as ChildDressIconThinDuotone } from "../static/duotone/c.js";
import { ChildDressIconLight as ChildDressIconLightSharp, ChildDressIconRegular as ChildDressIconRegularSharp, ChildDressIconSolid as ChildDressIconSolidSharp, ChildDressIconThin as ChildDressIconThinSharp } from "../static/sharp/c.js";
import { ChildDressIconLight as ChildDressIconLightSharpDuotone, ChildDressIconRegular as ChildDressIconRegularSharpDuotone, ChildDressIconSolid as ChildDressIconSolidSharpDuotone, ChildDressIconThin as ChildDressIconThinSharpDuotone } from "../static/sharp-duotone/c.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": ChildDressIconLightClassic,
    "regular": ChildDressIconRegularClassic,
    "solid": ChildDressIconSolidClassic,
    "thin": ChildDressIconThinClassic,
  },
  "duotone": {
    "default": ChildDressIconDefaultDuotone,
    "light": ChildDressIconLightDuotone,
    "regular": ChildDressIconRegularDuotone,
    "thin": ChildDressIconThinDuotone,
  },
  "sharp": {
    "light": ChildDressIconLightSharp,
    "regular": ChildDressIconRegularSharp,
    "solid": ChildDressIconSolidSharp,
    "thin": ChildDressIconThinSharp,
  },
  "sharp-duotone": {
    "light": ChildDressIconLightSharpDuotone,
    "regular": ChildDressIconRegularSharpDuotone,
    "solid": ChildDressIconSolidSharpDuotone,
    "thin": ChildDressIconThinSharpDuotone,
  },
};

export const ChildDressIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
