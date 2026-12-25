import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { DharmachakraIconLight as DharmachakraIconLightClassic, DharmachakraIconRegular as DharmachakraIconRegularClassic, DharmachakraIconSolid as DharmachakraIconSolidClassic, DharmachakraIconThin as DharmachakraIconThinClassic } from "../static/classic/d.js";
import { DharmachakraIconDefault as DharmachakraIconDefaultDuotone, DharmachakraIconLight as DharmachakraIconLightDuotone, DharmachakraIconRegular as DharmachakraIconRegularDuotone, DharmachakraIconThin as DharmachakraIconThinDuotone } from "../static/duotone/d.js";
import { DharmachakraIconLight as DharmachakraIconLightSharp, DharmachakraIconRegular as DharmachakraIconRegularSharp, DharmachakraIconSolid as DharmachakraIconSolidSharp, DharmachakraIconThin as DharmachakraIconThinSharp } from "../static/sharp/d.js";
import { DharmachakraIconLight as DharmachakraIconLightSharpDuotone, DharmachakraIconRegular as DharmachakraIconRegularSharpDuotone, DharmachakraIconSolid as DharmachakraIconSolidSharpDuotone, DharmachakraIconThin as DharmachakraIconThinSharpDuotone } from "../static/sharp-duotone/d.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": DharmachakraIconLightClassic,
    "regular": DharmachakraIconRegularClassic,
    "solid": DharmachakraIconSolidClassic,
    "thin": DharmachakraIconThinClassic,
  },
  "duotone": {
    "default": DharmachakraIconDefaultDuotone,
    "light": DharmachakraIconLightDuotone,
    "regular": DharmachakraIconRegularDuotone,
    "thin": DharmachakraIconThinDuotone,
  },
  "sharp": {
    "light": DharmachakraIconLightSharp,
    "regular": DharmachakraIconRegularSharp,
    "solid": DharmachakraIconSolidSharp,
    "thin": DharmachakraIconThinSharp,
  },
  "sharp-duotone": {
    "light": DharmachakraIconLightSharpDuotone,
    "regular": DharmachakraIconRegularSharpDuotone,
    "solid": DharmachakraIconSolidSharpDuotone,
    "thin": DharmachakraIconThinSharpDuotone,
  },
};

export const DharmachakraIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
