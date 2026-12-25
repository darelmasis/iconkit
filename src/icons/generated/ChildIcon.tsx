import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { ChildIconLight as ChildIconLightClassic, ChildIconRegular as ChildIconRegularClassic, ChildIconSolid as ChildIconSolidClassic, ChildIconThin as ChildIconThinClassic } from "../static/classic/c.js";
import { ChildIconDefault as ChildIconDefaultDuotone, ChildIconLight as ChildIconLightDuotone, ChildIconRegular as ChildIconRegularDuotone, ChildIconThin as ChildIconThinDuotone } from "../static/duotone/c.js";
import { ChildIconLight as ChildIconLightSharp, ChildIconRegular as ChildIconRegularSharp, ChildIconSolid as ChildIconSolidSharp, ChildIconThin as ChildIconThinSharp } from "../static/sharp/c.js";
import { ChildIconLight as ChildIconLightSharpDuotone, ChildIconRegular as ChildIconRegularSharpDuotone, ChildIconSolid as ChildIconSolidSharpDuotone, ChildIconThin as ChildIconThinSharpDuotone } from "../static/sharp-duotone/c.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": ChildIconLightClassic,
    "regular": ChildIconRegularClassic,
    "solid": ChildIconSolidClassic,
    "thin": ChildIconThinClassic,
  },
  "duotone": {
    "default": ChildIconDefaultDuotone,
    "light": ChildIconLightDuotone,
    "regular": ChildIconRegularDuotone,
    "thin": ChildIconThinDuotone,
  },
  "sharp": {
    "light": ChildIconLightSharp,
    "regular": ChildIconRegularSharp,
    "solid": ChildIconSolidSharp,
    "thin": ChildIconThinSharp,
  },
  "sharp-duotone": {
    "light": ChildIconLightSharpDuotone,
    "regular": ChildIconRegularSharpDuotone,
    "solid": ChildIconSolidSharpDuotone,
    "thin": ChildIconThinSharpDuotone,
  },
};

export const ChildIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
