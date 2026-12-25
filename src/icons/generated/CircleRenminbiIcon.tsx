import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { CircleRenminbiIconLight as CircleRenminbiIconLightClassic, CircleRenminbiIconRegular as CircleRenminbiIconRegularClassic, CircleRenminbiIconSolid as CircleRenminbiIconSolidClassic, CircleRenminbiIconThin as CircleRenminbiIconThinClassic } from "../static/classic/c.js";
import { CircleRenminbiIconDefault as CircleRenminbiIconDefaultDuotone, CircleRenminbiIconLight as CircleRenminbiIconLightDuotone, CircleRenminbiIconRegular as CircleRenminbiIconRegularDuotone, CircleRenminbiIconThin as CircleRenminbiIconThinDuotone } from "../static/duotone/c.js";
import { CircleRenminbiIconLight as CircleRenminbiIconLightSharp, CircleRenminbiIconRegular as CircleRenminbiIconRegularSharp, CircleRenminbiIconSolid as CircleRenminbiIconSolidSharp, CircleRenminbiIconThin as CircleRenminbiIconThinSharp } from "../static/sharp/c.js";
import { CircleRenminbiIconLight as CircleRenminbiIconLightSharpDuotone, CircleRenminbiIconRegular as CircleRenminbiIconRegularSharpDuotone, CircleRenminbiIconSolid as CircleRenminbiIconSolidSharpDuotone, CircleRenminbiIconThin as CircleRenminbiIconThinSharpDuotone } from "../static/sharp-duotone/c.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": CircleRenminbiIconLightClassic,
    "regular": CircleRenminbiIconRegularClassic,
    "solid": CircleRenminbiIconSolidClassic,
    "thin": CircleRenminbiIconThinClassic,
  },
  "duotone": {
    "default": CircleRenminbiIconDefaultDuotone,
    "light": CircleRenminbiIconLightDuotone,
    "regular": CircleRenminbiIconRegularDuotone,
    "thin": CircleRenminbiIconThinDuotone,
  },
  "sharp": {
    "light": CircleRenminbiIconLightSharp,
    "regular": CircleRenminbiIconRegularSharp,
    "solid": CircleRenminbiIconSolidSharp,
    "thin": CircleRenminbiIconThinSharp,
  },
  "sharp-duotone": {
    "light": CircleRenminbiIconLightSharpDuotone,
    "regular": CircleRenminbiIconRegularSharpDuotone,
    "solid": CircleRenminbiIconSolidSharpDuotone,
    "thin": CircleRenminbiIconThinSharpDuotone,
  },
};

export const CircleRenminbiIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
