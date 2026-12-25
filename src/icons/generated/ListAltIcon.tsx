import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { ListAltIconLight as ListAltIconLightClassic, ListAltIconRegular as ListAltIconRegularClassic, ListAltIconSolid as ListAltIconSolidClassic, ListAltIconThin as ListAltIconThinClassic } from "../static/classic/l.js";
import { ListAltIconDefault as ListAltIconDefaultDuotone, ListAltIconLight as ListAltIconLightDuotone, ListAltIconRegular as ListAltIconRegularDuotone, ListAltIconThin as ListAltIconThinDuotone } from "../static/duotone/l.js";
import { ListAltIconLight as ListAltIconLightSharp, ListAltIconRegular as ListAltIconRegularSharp, ListAltIconSolid as ListAltIconSolidSharp, ListAltIconThin as ListAltIconThinSharp } from "../static/sharp/l.js";
import { ListAltIconLight as ListAltIconLightSharpDuotone, ListAltIconRegular as ListAltIconRegularSharpDuotone, ListAltIconSolid as ListAltIconSolidSharpDuotone, ListAltIconThin as ListAltIconThinSharpDuotone } from "../static/sharp-duotone/l.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": ListAltIconLightClassic,
    "regular": ListAltIconRegularClassic,
    "solid": ListAltIconSolidClassic,
    "thin": ListAltIconThinClassic,
  },
  "duotone": {
    "default": ListAltIconDefaultDuotone,
    "light": ListAltIconLightDuotone,
    "regular": ListAltIconRegularDuotone,
    "thin": ListAltIconThinDuotone,
  },
  "sharp": {
    "light": ListAltIconLightSharp,
    "regular": ListAltIconRegularSharp,
    "solid": ListAltIconSolidSharp,
    "thin": ListAltIconThinSharp,
  },
  "sharp-duotone": {
    "light": ListAltIconLightSharpDuotone,
    "regular": ListAltIconRegularSharpDuotone,
    "solid": ListAltIconSolidSharpDuotone,
    "thin": ListAltIconThinSharpDuotone,
  },
};

export const ListAltIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
