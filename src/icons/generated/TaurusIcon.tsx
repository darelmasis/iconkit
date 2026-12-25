import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { TaurusIconLight as TaurusIconLightClassic, TaurusIconRegular as TaurusIconRegularClassic, TaurusIconSolid as TaurusIconSolidClassic, TaurusIconThin as TaurusIconThinClassic } from "../static/classic/t.js";
import { TaurusIconLight as TaurusIconLightDuotone, TaurusIconRegular as TaurusIconRegularDuotone, TaurusIconThin as TaurusIconThinDuotone } from "../static/duotone/t.js";
import { TaurusIconLight as TaurusIconLightSharp, TaurusIconRegular as TaurusIconRegularSharp, TaurusIconSolid as TaurusIconSolidSharp, TaurusIconThin as TaurusIconThinSharp } from "../static/sharp/t.js";
import { TaurusIconLight as TaurusIconLightSharpDuotone, TaurusIconRegular as TaurusIconRegularSharpDuotone, TaurusIconThin as TaurusIconThinSharpDuotone } from "../static/sharp-duotone/t.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": TaurusIconLightClassic,
    "regular": TaurusIconRegularClassic,
    "solid": TaurusIconSolidClassic,
    "thin": TaurusIconThinClassic,
  },
  "duotone": {
    "light": TaurusIconLightDuotone,
    "regular": TaurusIconRegularDuotone,
    "thin": TaurusIconThinDuotone,
  },
  "sharp": {
    "light": TaurusIconLightSharp,
    "regular": TaurusIconRegularSharp,
    "solid": TaurusIconSolidSharp,
    "thin": TaurusIconThinSharp,
  },
  "sharp-duotone": {
    "light": TaurusIconLightSharpDuotone,
    "regular": TaurusIconRegularSharpDuotone,
    "thin": TaurusIconThinSharpDuotone,
  },
};

export const TaurusIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
