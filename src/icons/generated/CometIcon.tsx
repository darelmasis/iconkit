import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { CometIconLight as CometIconLightClassic, CometIconRegular as CometIconRegularClassic, CometIconSolid as CometIconSolidClassic, CometIconThin as CometIconThinClassic } from "../static/classic/c.js";
import { CometIconDefault as CometIconDefaultDuotone, CometIconLight as CometIconLightDuotone, CometIconRegular as CometIconRegularDuotone, CometIconThin as CometIconThinDuotone } from "../static/duotone/c.js";
import { CometIconLight as CometIconLightSharp, CometIconRegular as CometIconRegularSharp, CometIconSolid as CometIconSolidSharp, CometIconThin as CometIconThinSharp } from "../static/sharp/c.js";
import { CometIconLight as CometIconLightSharpDuotone, CometIconRegular as CometIconRegularSharpDuotone, CometIconSolid as CometIconSolidSharpDuotone, CometIconThin as CometIconThinSharpDuotone } from "../static/sharp-duotone/c.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": CometIconLightClassic,
    "regular": CometIconRegularClassic,
    "solid": CometIconSolidClassic,
    "thin": CometIconThinClassic,
  },
  "duotone": {
    "default": CometIconDefaultDuotone,
    "light": CometIconLightDuotone,
    "regular": CometIconRegularDuotone,
    "thin": CometIconThinDuotone,
  },
  "sharp": {
    "light": CometIconLightSharp,
    "regular": CometIconRegularSharp,
    "solid": CometIconSolidSharp,
    "thin": CometIconThinSharp,
  },
  "sharp-duotone": {
    "light": CometIconLightSharpDuotone,
    "regular": CometIconRegularSharpDuotone,
    "solid": CometIconSolidSharpDuotone,
    "thin": CometIconThinSharpDuotone,
  },
};

export const CometIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
