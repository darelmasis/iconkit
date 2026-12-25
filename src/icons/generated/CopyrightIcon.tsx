import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { CopyrightIconLight as CopyrightIconLightClassic, CopyrightIconRegular as CopyrightIconRegularClassic, CopyrightIconSolid as CopyrightIconSolidClassic, CopyrightIconThin as CopyrightIconThinClassic } from "../static/classic/c.js";
import { CopyrightIconDefault as CopyrightIconDefaultDuotone, CopyrightIconLight as CopyrightIconLightDuotone, CopyrightIconRegular as CopyrightIconRegularDuotone, CopyrightIconThin as CopyrightIconThinDuotone } from "../static/duotone/c.js";
import { CopyrightIconLight as CopyrightIconLightSharp, CopyrightIconRegular as CopyrightIconRegularSharp, CopyrightIconSolid as CopyrightIconSolidSharp, CopyrightIconThin as CopyrightIconThinSharp } from "../static/sharp/c.js";
import { CopyrightIconLight as CopyrightIconLightSharpDuotone, CopyrightIconRegular as CopyrightIconRegularSharpDuotone, CopyrightIconSolid as CopyrightIconSolidSharpDuotone, CopyrightIconThin as CopyrightIconThinSharpDuotone } from "../static/sharp-duotone/c.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": CopyrightIconLightClassic,
    "regular": CopyrightIconRegularClassic,
    "solid": CopyrightIconSolidClassic,
    "thin": CopyrightIconThinClassic,
  },
  "duotone": {
    "default": CopyrightIconDefaultDuotone,
    "light": CopyrightIconLightDuotone,
    "regular": CopyrightIconRegularDuotone,
    "thin": CopyrightIconThinDuotone,
  },
  "sharp": {
    "light": CopyrightIconLightSharp,
    "regular": CopyrightIconRegularSharp,
    "solid": CopyrightIconSolidSharp,
    "thin": CopyrightIconThinSharp,
  },
  "sharp-duotone": {
    "light": CopyrightIconLightSharpDuotone,
    "regular": CopyrightIconRegularSharpDuotone,
    "solid": CopyrightIconSolidSharpDuotone,
    "thin": CopyrightIconThinSharpDuotone,
  },
};

export const CopyrightIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
