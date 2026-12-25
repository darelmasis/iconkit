import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { PersonArmsRaisedIconLight as PersonArmsRaisedIconLightClassic, PersonArmsRaisedIconRegular as PersonArmsRaisedIconRegularClassic, PersonArmsRaisedIconSolid as PersonArmsRaisedIconSolidClassic, PersonArmsRaisedIconThin as PersonArmsRaisedIconThinClassic } from "../static/classic/p.js";
import { PersonArmsRaisedIconDefault as PersonArmsRaisedIconDefaultDuotone, PersonArmsRaisedIconLight as PersonArmsRaisedIconLightDuotone, PersonArmsRaisedIconRegular as PersonArmsRaisedIconRegularDuotone, PersonArmsRaisedIconThin as PersonArmsRaisedIconThinDuotone } from "../static/duotone/p.js";
import { PersonArmsRaisedIconLight as PersonArmsRaisedIconLightSharp, PersonArmsRaisedIconRegular as PersonArmsRaisedIconRegularSharp, PersonArmsRaisedIconSolid as PersonArmsRaisedIconSolidSharp, PersonArmsRaisedIconThin as PersonArmsRaisedIconThinSharp } from "../static/sharp/p.js";
import { PersonArmsRaisedIconLight as PersonArmsRaisedIconLightSharpDuotone, PersonArmsRaisedIconRegular as PersonArmsRaisedIconRegularSharpDuotone, PersonArmsRaisedIconSolid as PersonArmsRaisedIconSolidSharpDuotone, PersonArmsRaisedIconThin as PersonArmsRaisedIconThinSharpDuotone } from "../static/sharp-duotone/p.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": PersonArmsRaisedIconLightClassic,
    "regular": PersonArmsRaisedIconRegularClassic,
    "solid": PersonArmsRaisedIconSolidClassic,
    "thin": PersonArmsRaisedIconThinClassic,
  },
  "duotone": {
    "default": PersonArmsRaisedIconDefaultDuotone,
    "light": PersonArmsRaisedIconLightDuotone,
    "regular": PersonArmsRaisedIconRegularDuotone,
    "thin": PersonArmsRaisedIconThinDuotone,
  },
  "sharp": {
    "light": PersonArmsRaisedIconLightSharp,
    "regular": PersonArmsRaisedIconRegularSharp,
    "solid": PersonArmsRaisedIconSolidSharp,
    "thin": PersonArmsRaisedIconThinSharp,
  },
  "sharp-duotone": {
    "light": PersonArmsRaisedIconLightSharpDuotone,
    "regular": PersonArmsRaisedIconRegularSharpDuotone,
    "solid": PersonArmsRaisedIconSolidSharpDuotone,
    "thin": PersonArmsRaisedIconThinSharpDuotone,
  },
};

export const PersonArmsRaisedIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
