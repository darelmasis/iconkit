import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { BoxTissueIconLight as BoxTissueIconLightClassic, BoxTissueIconRegular as BoxTissueIconRegularClassic, BoxTissueIconSolid as BoxTissueIconSolidClassic, BoxTissueIconThin as BoxTissueIconThinClassic } from "../static/classic/b.js";
import { BoxTissueIconDefault as BoxTissueIconDefaultDuotone, BoxTissueIconLight as BoxTissueIconLightDuotone, BoxTissueIconRegular as BoxTissueIconRegularDuotone, BoxTissueIconThin as BoxTissueIconThinDuotone } from "../static/duotone/b.js";
import { BoxTissueIconLight as BoxTissueIconLightSharp, BoxTissueIconRegular as BoxTissueIconRegularSharp, BoxTissueIconSolid as BoxTissueIconSolidSharp, BoxTissueIconThin as BoxTissueIconThinSharp } from "../static/sharp/b.js";
import { BoxTissueIconLight as BoxTissueIconLightSharpDuotone, BoxTissueIconRegular as BoxTissueIconRegularSharpDuotone, BoxTissueIconSolid as BoxTissueIconSolidSharpDuotone, BoxTissueIconThin as BoxTissueIconThinSharpDuotone } from "../static/sharp-duotone/b.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": BoxTissueIconLightClassic,
    "regular": BoxTissueIconRegularClassic,
    "solid": BoxTissueIconSolidClassic,
    "thin": BoxTissueIconThinClassic,
  },
  "duotone": {
    "default": BoxTissueIconDefaultDuotone,
    "light": BoxTissueIconLightDuotone,
    "regular": BoxTissueIconRegularDuotone,
    "thin": BoxTissueIconThinDuotone,
  },
  "sharp": {
    "light": BoxTissueIconLightSharp,
    "regular": BoxTissueIconRegularSharp,
    "solid": BoxTissueIconSolidSharp,
    "thin": BoxTissueIconThinSharp,
  },
  "sharp-duotone": {
    "light": BoxTissueIconLightSharpDuotone,
    "regular": BoxTissueIconRegularSharpDuotone,
    "solid": BoxTissueIconSolidSharpDuotone,
    "thin": BoxTissueIconThinSharpDuotone,
  },
};

export const BoxTissueIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
