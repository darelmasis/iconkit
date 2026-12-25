import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { CircleTrashIconLight as CircleTrashIconLightClassic, CircleTrashIconRegular as CircleTrashIconRegularClassic, CircleTrashIconSolid as CircleTrashIconSolidClassic, CircleTrashIconThin as CircleTrashIconThinClassic } from "../static/classic/c.js";
import { CircleTrashIconDefault as CircleTrashIconDefaultDuotone, CircleTrashIconLight as CircleTrashIconLightDuotone, CircleTrashIconRegular as CircleTrashIconRegularDuotone, CircleTrashIconThin as CircleTrashIconThinDuotone } from "../static/duotone/c.js";
import { CircleTrashIconLight as CircleTrashIconLightSharp, CircleTrashIconRegular as CircleTrashIconRegularSharp, CircleTrashIconSolid as CircleTrashIconSolidSharp, CircleTrashIconThin as CircleTrashIconThinSharp } from "../static/sharp/c.js";
import { CircleTrashIconLight as CircleTrashIconLightSharpDuotone, CircleTrashIconRegular as CircleTrashIconRegularSharpDuotone, CircleTrashIconSolid as CircleTrashIconSolidSharpDuotone, CircleTrashIconThin as CircleTrashIconThinSharpDuotone } from "../static/sharp-duotone/c.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": CircleTrashIconLightClassic,
    "regular": CircleTrashIconRegularClassic,
    "solid": CircleTrashIconSolidClassic,
    "thin": CircleTrashIconThinClassic,
  },
  "duotone": {
    "default": CircleTrashIconDefaultDuotone,
    "light": CircleTrashIconLightDuotone,
    "regular": CircleTrashIconRegularDuotone,
    "thin": CircleTrashIconThinDuotone,
  },
  "sharp": {
    "light": CircleTrashIconLightSharp,
    "regular": CircleTrashIconRegularSharp,
    "solid": CircleTrashIconSolidSharp,
    "thin": CircleTrashIconThinSharp,
  },
  "sharp-duotone": {
    "light": CircleTrashIconLightSharpDuotone,
    "regular": CircleTrashIconRegularSharpDuotone,
    "solid": CircleTrashIconSolidSharpDuotone,
    "thin": CircleTrashIconThinSharpDuotone,
  },
};

export const CircleTrashIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
