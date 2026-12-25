import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { PersonWaterArmsRaisedIconLight as PersonWaterArmsRaisedIconLightClassic, PersonWaterArmsRaisedIconRegular as PersonWaterArmsRaisedIconRegularClassic, PersonWaterArmsRaisedIconSolid as PersonWaterArmsRaisedIconSolidClassic, PersonWaterArmsRaisedIconThin as PersonWaterArmsRaisedIconThinClassic } from "../static/classic/p.js";
import { PersonWaterArmsRaisedIconDefault as PersonWaterArmsRaisedIconDefaultDuotone, PersonWaterArmsRaisedIconLight as PersonWaterArmsRaisedIconLightDuotone, PersonWaterArmsRaisedIconRegular as PersonWaterArmsRaisedIconRegularDuotone, PersonWaterArmsRaisedIconThin as PersonWaterArmsRaisedIconThinDuotone } from "../static/duotone/p.js";
import { PersonWaterArmsRaisedIconLight as PersonWaterArmsRaisedIconLightSharp, PersonWaterArmsRaisedIconRegular as PersonWaterArmsRaisedIconRegularSharp, PersonWaterArmsRaisedIconSolid as PersonWaterArmsRaisedIconSolidSharp, PersonWaterArmsRaisedIconThin as PersonWaterArmsRaisedIconThinSharp } from "../static/sharp/p.js";
import { PersonWaterArmsRaisedIconLight as PersonWaterArmsRaisedIconLightSharpDuotone, PersonWaterArmsRaisedIconRegular as PersonWaterArmsRaisedIconRegularSharpDuotone, PersonWaterArmsRaisedIconSolid as PersonWaterArmsRaisedIconSolidSharpDuotone, PersonWaterArmsRaisedIconThin as PersonWaterArmsRaisedIconThinSharpDuotone } from "../static/sharp-duotone/p.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": PersonWaterArmsRaisedIconLightClassic,
    "regular": PersonWaterArmsRaisedIconRegularClassic,
    "solid": PersonWaterArmsRaisedIconSolidClassic,
    "thin": PersonWaterArmsRaisedIconThinClassic,
  },
  "duotone": {
    "default": PersonWaterArmsRaisedIconDefaultDuotone,
    "light": PersonWaterArmsRaisedIconLightDuotone,
    "regular": PersonWaterArmsRaisedIconRegularDuotone,
    "thin": PersonWaterArmsRaisedIconThinDuotone,
  },
  "sharp": {
    "light": PersonWaterArmsRaisedIconLightSharp,
    "regular": PersonWaterArmsRaisedIconRegularSharp,
    "solid": PersonWaterArmsRaisedIconSolidSharp,
    "thin": PersonWaterArmsRaisedIconThinSharp,
  },
  "sharp-duotone": {
    "light": PersonWaterArmsRaisedIconLightSharpDuotone,
    "regular": PersonWaterArmsRaisedIconRegularSharpDuotone,
    "solid": PersonWaterArmsRaisedIconSolidSharpDuotone,
    "thin": PersonWaterArmsRaisedIconThinSharpDuotone,
  },
};

export const PersonWaterArmsRaisedIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
