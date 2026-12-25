import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { ListDotsIconLight as ListDotsIconLightClassic, ListDotsIconRegular as ListDotsIconRegularClassic, ListDotsIconSolid as ListDotsIconSolidClassic, ListDotsIconThin as ListDotsIconThinClassic } from "../static/classic/l.js";
import { ListDotsIconDefault as ListDotsIconDefaultDuotone, ListDotsIconLight as ListDotsIconLightDuotone, ListDotsIconRegular as ListDotsIconRegularDuotone, ListDotsIconThin as ListDotsIconThinDuotone } from "../static/duotone/l.js";
import { ListDotsIconLight as ListDotsIconLightSharp, ListDotsIconRegular as ListDotsIconRegularSharp, ListDotsIconSolid as ListDotsIconSolidSharp, ListDotsIconThin as ListDotsIconThinSharp } from "../static/sharp/l.js";
import { ListDotsIconLight as ListDotsIconLightSharpDuotone, ListDotsIconRegular as ListDotsIconRegularSharpDuotone, ListDotsIconSolid as ListDotsIconSolidSharpDuotone, ListDotsIconThin as ListDotsIconThinSharpDuotone } from "../static/sharp-duotone/l.js";
import { ListDotsIconDuoSemibold as ListDotsIconDuoSemiboldUtility, ListDotsIconFillSemibold as ListDotsIconFillSemiboldUtility, ListDotsIconSemibold as ListDotsIconSemiboldUtility } from "../static/utility/l.js";
import { ListDotsIconSemibold as ListDotsIconSemiboldWhiteboard } from "../static/whiteboard/l.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": ListDotsIconLightClassic,
    "regular": ListDotsIconRegularClassic,
    "solid": ListDotsIconSolidClassic,
    "thin": ListDotsIconThinClassic,
  },
  "duotone": {
    "default": ListDotsIconDefaultDuotone,
    "light": ListDotsIconLightDuotone,
    "regular": ListDotsIconRegularDuotone,
    "thin": ListDotsIconThinDuotone,
  },
  "sharp": {
    "light": ListDotsIconLightSharp,
    "regular": ListDotsIconRegularSharp,
    "solid": ListDotsIconSolidSharp,
    "thin": ListDotsIconThinSharp,
  },
  "sharp-duotone": {
    "light": ListDotsIconLightSharpDuotone,
    "regular": ListDotsIconRegularSharpDuotone,
    "solid": ListDotsIconSolidSharpDuotone,
    "thin": ListDotsIconThinSharpDuotone,
  },
  "utility": {
    "duo-semibold": ListDotsIconDuoSemiboldUtility,
    "fill-semibold": ListDotsIconFillSemiboldUtility,
    "semibold": ListDotsIconSemiboldUtility,
  },
  "whiteboard": {
    "semibold": ListDotsIconSemiboldWhiteboard,
  },
};

export const ListDotsIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
