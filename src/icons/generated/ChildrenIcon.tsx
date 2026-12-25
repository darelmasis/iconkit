import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { ChildrenIconLight as ChildrenIconLightClassic, ChildrenIconRegular as ChildrenIconRegularClassic, ChildrenIconSolid as ChildrenIconSolidClassic, ChildrenIconThin as ChildrenIconThinClassic } from "../static/classic/c.js";
import { ChildrenIconDefault as ChildrenIconDefaultDuotone, ChildrenIconLight as ChildrenIconLightDuotone, ChildrenIconRegular as ChildrenIconRegularDuotone, ChildrenIconThin as ChildrenIconThinDuotone } from "../static/duotone/c.js";
import { ChildrenIconLight as ChildrenIconLightSharp, ChildrenIconRegular as ChildrenIconRegularSharp, ChildrenIconSolid as ChildrenIconSolidSharp, ChildrenIconThin as ChildrenIconThinSharp } from "../static/sharp/c.js";
import { ChildrenIconLight as ChildrenIconLightSharpDuotone, ChildrenIconRegular as ChildrenIconRegularSharpDuotone, ChildrenIconSolid as ChildrenIconSolidSharpDuotone, ChildrenIconThin as ChildrenIconThinSharpDuotone } from "../static/sharp-duotone/c.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": ChildrenIconLightClassic,
    "regular": ChildrenIconRegularClassic,
    "solid": ChildrenIconSolidClassic,
    "thin": ChildrenIconThinClassic,
  },
  "duotone": {
    "default": ChildrenIconDefaultDuotone,
    "light": ChildrenIconLightDuotone,
    "regular": ChildrenIconRegularDuotone,
    "thin": ChildrenIconThinDuotone,
  },
  "sharp": {
    "light": ChildrenIconLightSharp,
    "regular": ChildrenIconRegularSharp,
    "solid": ChildrenIconSolidSharp,
    "thin": ChildrenIconThinSharp,
  },
  "sharp-duotone": {
    "light": ChildrenIconLightSharpDuotone,
    "regular": ChildrenIconRegularSharpDuotone,
    "solid": ChildrenIconSolidSharpDuotone,
    "thin": ChildrenIconThinSharpDuotone,
  },
};

export const ChildrenIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
