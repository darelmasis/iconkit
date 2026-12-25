import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { PersonCirclePlusIconLight as PersonCirclePlusIconLightClassic, PersonCirclePlusIconRegular as PersonCirclePlusIconRegularClassic, PersonCirclePlusIconSolid as PersonCirclePlusIconSolidClassic, PersonCirclePlusIconThin as PersonCirclePlusIconThinClassic } from "../static/classic/p.js";
import { PersonCirclePlusIconDefault as PersonCirclePlusIconDefaultDuotone, PersonCirclePlusIconLight as PersonCirclePlusIconLightDuotone, PersonCirclePlusIconRegular as PersonCirclePlusIconRegularDuotone, PersonCirclePlusIconThin as PersonCirclePlusIconThinDuotone } from "../static/duotone/p.js";
import { PersonCirclePlusIconLight as PersonCirclePlusIconLightSharp, PersonCirclePlusIconRegular as PersonCirclePlusIconRegularSharp, PersonCirclePlusIconSolid as PersonCirclePlusIconSolidSharp, PersonCirclePlusIconThin as PersonCirclePlusIconThinSharp } from "../static/sharp/p.js";
import { PersonCirclePlusIconLight as PersonCirclePlusIconLightSharpDuotone, PersonCirclePlusIconRegular as PersonCirclePlusIconRegularSharpDuotone, PersonCirclePlusIconSolid as PersonCirclePlusIconSolidSharpDuotone, PersonCirclePlusIconThin as PersonCirclePlusIconThinSharpDuotone } from "../static/sharp-duotone/p.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": PersonCirclePlusIconLightClassic,
    "regular": PersonCirclePlusIconRegularClassic,
    "solid": PersonCirclePlusIconSolidClassic,
    "thin": PersonCirclePlusIconThinClassic,
  },
  "duotone": {
    "default": PersonCirclePlusIconDefaultDuotone,
    "light": PersonCirclePlusIconLightDuotone,
    "regular": PersonCirclePlusIconRegularDuotone,
    "thin": PersonCirclePlusIconThinDuotone,
  },
  "sharp": {
    "light": PersonCirclePlusIconLightSharp,
    "regular": PersonCirclePlusIconRegularSharp,
    "solid": PersonCirclePlusIconSolidSharp,
    "thin": PersonCirclePlusIconThinSharp,
  },
  "sharp-duotone": {
    "light": PersonCirclePlusIconLightSharpDuotone,
    "regular": PersonCirclePlusIconRegularSharpDuotone,
    "solid": PersonCirclePlusIconSolidSharpDuotone,
    "thin": PersonCirclePlusIconThinSharpDuotone,
  },
};

export const PersonCirclePlusIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
